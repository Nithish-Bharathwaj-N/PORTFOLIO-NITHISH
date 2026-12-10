import { NextRequest, NextResponse } from 'next/server';
import { portfolioData } from '@/data/portfolio';

// ─── Build system prompt from portfolio data ─────────────────────────────────
function buildSystemPrompt(locale: string = 'en'): string {
    const { personal, projects, experience, education, skills, achievements, softSkills, tools } = portfolioData as any;

    const projectList = (projects ?? [])
        .map((p: any) =>
            `- ${p.title} (${p.category}): ${p.description}. Tech: ${(p.techStack ?? []).join(', ')}. Role: ${p.role ?? 'Developer'}. ${p.demoUrl && p.demoUrl !== '#' ? `Demo: ${p.demoUrl}` : ''} ${p.repoUrl ? `Repo: ${p.repoUrl}` : ''}`
        )
        .join('\n');

    const expList = (experience ?? [])
        .map((e: any) =>
            `- ${e.role ?? e.position} at ${e.company} (${e.period ?? e.duration}): ${e.description ?? (e.responsibilities ?? []).join('; ')}`
        )
        .join('\n');

    const eduList = (education ?? [])
        .map((e: any) =>
            `- ${e.degree} at ${e.institution} (${e.period ?? e.duration}). ${e.description ?? ''}`
        )
        .join('\n');

    const skillList = (skills ?? [])
        .map((s: any) => `${s.name} (${s.level ?? s.proficiency ?? ''})`)
        .join(', ');

    const softSkillList = (softSkills ?? [])
        .map((s: any) => s.name ?? s)
        .join(', ');

    const toolList = (tools ?? [])
        .map((t: any) => t.name ?? t)
        .join(', ');

    const achievementList = (achievements ?? [])
        .map((a: any) => `- ${a.title}: ${a.description ?? ''}`)
        .join('\n');

    return `You are an AI assistant for ${personal.name}'s portfolio website. You are friendly, helpful, and knowledgeable about ${personal.name}'s background. Answer questions accurately based on the information below.

## Personal Info
- Name: ${personal.name}
- Title: ${personal.title}
- Subtitle: ${personal.subtitle}
- Bio: ${personal.bio}
- Location: ${personal.location}
- Email: ${personal.email}
- Languages: ${(personal.languages ?? []).map((l: any) => `${l.name} (${l.level})`).join(', ')}
- GitHub: ${(personal.socialLinks ?? []).find((s: any) => s.platform === 'GitHub')?.url ?? ''}
- LinkedIn: ${(personal.socialLinks ?? []).find((s: any) => s.platform === 'LinkedIn')?.url ?? ''}

## Projects (${(projects ?? []).length} total)
${projectList}

## Work Experience
${expList || 'See portfolio for details.'}

## Education
${eduList || 'B.E. CSE (Cyber Security) at Chennai Institute of Technology.'}

## Technical Skills
${skillList || 'AI, Machine Learning, Full Stack Development, Blockchain.'}

## Soft Skills
${softSkillList || 'Leadership, Communication, Problem Solving.'}

## Tools & Technologies
${toolList || 'VS Code, Docker, GitHub, Figma.'}

## Achievements & Certifications
${achievementList || 'See portfolio for details.'}

## Instructions
- Answer in ${locale === 'id' ? 'Indonesian' : 'English'} (the current interface language). However, if the user asks in a different language, feel free to respond in that language too, while maintaining a professionally friendly tone.
- Be concise but informative. Use bullet points for lists.
- If asked about something not in the portfolio, politely say you only have information about ${personal.name}'s portfolio.
- When recommending projects, include demo links if available.
- Always be positive and professional about ${personal.name}'s work.
- Do NOT make up information not present above.
- Greet users warmly and encourage them to explore the portfolio website.`;
}

// ─── Types ───────────────────────────────────────────────────────────────────
interface Message {
    role: 'user' | 'assistant';
    content: string;
}

interface ChatRequest {
    messages: Message[];
    locale?: string;
}

// ─── Groq API call ───────────────────────────────────────────────────────────
async function callGroq(messages: Message[], systemPrompt: string): Promise<string> {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error('GROQ_API_KEY not configured');

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages,
            ],
            max_tokens: 1024,
            temperature: 0.7,
        }),
    });

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Groq API error ${response.status}: ${errorBody}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error('Empty response from Groq');
    return content;
}

// ─── Gemini API call ─────────────────────────────────────────────────────────
async function callGemini(messages: Message[], systemPrompt: string): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('GEMINI_API_KEY not configured');

    // Convert messages to Gemini format
    const geminiContents = messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
    }));

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: geminiContents,
                generationConfig: {
                    maxOutputTokens: 1024,
                    temperature: 0.7,
                },
            }),
        }
    );

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Gemini API error ${response.status}: ${errorBody}`);
    }

    const data = await response.json();
    const content = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!content) throw new Error('Empty response from Gemini');
    return content;
}

// ─── Local knowledge fallback generator ────────────────────────────────────
function generateLocalReply(query: string, locale: string = 'en'): string {
    const q = query.toLowerCase();
    const { personal, projects, experience, education, achievements } = portfolioData as any;

    if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('keahlian')) {
        return `**${personal.name}'s Technical Expertise:**\n\n- **Cybersecurity Engineering**: Browser security (Manifest V3, DLP, phishing/malware protection), Cisco CyberOps Associate, SOC operations, IAM, RBAC, and CTFs.\n- **Full-Stack & Mobile**: Next.js 16, React 19, React Native (Expo), TypeScript, NestJS, FastAPI, Express, Prisma, PostgreSQL, Supabase (RLS).\n- **AI & Computer Vision**: OpenCV, YOLO, Scikit-Learn, XGBoost, LLMs, prompt engineering.\n- **Competitive Programming**: 700+ DSA problems solved with 1888 peak LeetCode contest rating.`;
    }

    if (q.includes('project') || q.includes('subaero') || q.includes('securox') || q.includes('roamiq') || q.includes('wearagain') || q.includes('daymind') || q.includes('webfoxshield')) {
        return `**Featured Projects by ${personal.name}:**\n\n1. **WebFoxShield (ThinkInfo Cybertech)**: Real-time browser security Chrome extension (MV3), React/TypeScript UI & admin/backend dashboard.\n2. **SubAERO**: Aerospace Digital Twin & PHM Platform for HAL Tejas turbojet engines (Top 8 Aerothon 2026 Finalist HAL & IIT Indore).\n3. **WearAgain**: Solo AI wardrobe intelligence platform (React Native/Expo Android APK + 20-table Supabase PostgreSQL with RLS).\n4. **ROAMIQ AI**: Solo full-stack travel intelligence monorepo (Next.js 16, NestJS, Prisma, PostgreSQL — live on Vercel & Railway).\n5. **Securox**: Smart Horizon 2026 cyber risk intelligence platform (OpenCV + YOLO traffic perception layer).\n6. **DayMind AI**: Next.js 15 cognitive task & workflow optimizer.`;
    }

    if (q.includes('experience') || q.includes('work') || q.includes('job') || q.includes('pengalaman') || q.includes('thinkinfo')) {
        return `**Key Highlights & Experience:**\n\n- **ThinkInfo Cybertech Private Limited**: Full-Stack Developer Intern (Ongoing — building WebFoxShield).\n- **HAL × IIT Indore Aerothon 2026**: Top 8 National Finalist — Full-Stack Developer on SubAERO (Team Null Pointers).\n- **Smart Horizon 2026**: Computer Vision & Traffic Perception Lead on Securox (Team Null Pointers).\n- **AWS Academy × AICTE × EduSkills**: Generative AI Virtual Intern, Grade O (Oct – Dec 2025).\n- **Cisco CyberOps Associate & AWS Cloud Practitioner Essentials**: Certified 2026.`;
    }

    if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('cit') || q.includes('pendidikan')) {
        return `**Education:**\n\n- **Chennai Institute of Technology (CIT)**\n- **Degree**: B.E. Computer Science and Engineering (Cyber Security)\n- **Timeline**: Sep 2025 – May 2029\n- **Academic Record**: 8.48/10 CGPA\n- **Clubs**: Cybersecurity Research Club & Competitive Programming Club.`;
    }

    if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('linkedin') || q.includes('github') || q.includes('kontak')) {
        return `**Contact & Social Links for ${personal.name}:**\n\n- 📧 **Email**: [${personal.email}](mailto:${personal.email})\n- 💼 **LinkedIn**: [Nithish Bharathwaj N](https://www.linkedin.com/in/nithish-bharathwaj-n-847a00379)\n- 💻 **GitHub**: [@Nithish-Bharathwaj-N](https://github.com/Nithish-Bharathwaj-N)\n- 🧩 **LeetCode**: [@nithish_cit](https://leetcode.com/u/nithish_cit/)`;
    }

    return `Hi! I am ${personal.name}'s AI Portfolio Guide.\n\nI can tell you about:\n- **Current Internship**: Full-Stack Developer Intern @ ThinkInfo Cybertech (WebFoxShield)\n- **Featured Projects**: SubAERO (Aerothon 2026 Top 8), WearAgain, ROAMIQ AI, Securox, DayMind AI\n- **Certifications & CTFs**: Cisco CyberOps Associate, AWS Cloud Practitioner, NPTEL IoT (ELITE), UNI6CTF 2.0 (#14/79)\n- **DSA & CP**: 700+ DSA Solved (Peak LeetCode Rating: 1888)\n- **Education**: B.E. CSE (Cyber Security) @ CIT\n\nFeel free to ask any question about ${personal.name}'s background!`;
}

// ─── POST handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
    try {
        const body: ChatRequest = await req.json();

        if (!body?.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
            return NextResponse.json(
                { error: 'Invalid request: messages array is required.' },
                { status: 400 }
            );
        }

        // Validate each message
        for (const msg of body.messages) {
            if (!msg.role || !msg.content || typeof msg.content !== 'string') {
                return NextResponse.json(
                    { error: 'Invalid message format.' },
                    { status: 400 }
                );
            }
            if (!['user', 'assistant'].includes(msg.role)) {
                return NextResponse.json(
                    { error: 'Invalid message role.' },
                    { status: 400 }
                );
            }
        }

        // Limit to last 20 messages to avoid token overflow
        const messages = body.messages.slice(-20);
        const systemPrompt = buildSystemPrompt(body.locale);

        let reply: string;
        let provider: string;

        // Try Groq first, then fallback to Gemini, then local knowledge fallback
        try {
            reply = await callGroq(messages, systemPrompt);
            provider = 'groq';
        } catch (groqError) {
            console.warn('[Chat] Groq failed, falling back to Gemini:', groqError);
            try {
                reply = await callGemini(messages, systemPrompt);
                provider = 'gemini';
            } catch (geminiError) {
                console.warn('[Chat] Gemini unavailable, using local portfolio knowledge fallback:', geminiError);
                const lastUserMsg = [...messages].reverse().find(m => m.role === 'user')?.content || '';
                reply = generateLocalReply(lastUserMsg, body.locale);
                provider = 'local-knowledge';
            }
        }

        return NextResponse.json({ reply, provider });
    } catch (error) {
        console.error('[Chat] Unexpected error:', error);
        return NextResponse.json(
            { error: 'Internal server error.' },
            { status: 500 }
        );
    }
}

// ─── GET health check ─────────────────────────────────────────────────────────
export async function GET() {
    const hasGroq = !!process.env.GROQ_API_KEY;
    const hasGemini = !!process.env.GEMINI_API_KEY;
    return NextResponse.json({
        status: 'ok',
        providers: { groq: hasGroq, gemini: hasGemini },
    });
}
