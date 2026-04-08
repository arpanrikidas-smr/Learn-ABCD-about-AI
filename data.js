/**
 * ABCD OF AI - CONTENT DATA STRUCTURE
 * 
 * This file contains all content for the AI Learning Hub.
 * Structure supports:
 * - Home, Learning, News, About sections
 * - Nested navigation in Learning section
 * - Multiple content types (text, list, code, info, image)
 */

// ===================================
// MAIN SITE CONTENT
// ===================================

const siteContent = {
    home: {
        title: 'ABCD of AI',
        content: `
            <div class="welcome-screen">
                <h1>Anyone Builds Clever Delegates</h1>
                <div class="welcome-icon">🤖</div>
                <p class="content-description">The ABCD of AI - Making AI Simple for Everyone</p>
                
                <div class="content-section">
                    <h2 class="section-title">👋 For Everyone!</h2>
                    <p>Whether you're a student, junior engineer, hardware engineer, teacher, doctor, lawyer, accountant, marketer, writer, or anyone else - this guide is for you. Learn how AI can help with your daily work, explained in simple everyday language.</p>
                    <p style="font-style: italic; color: var(--text-secondary); margin-top: 1rem;">Created by a hardware engineer passionate about AI. My mission: Show you how ANYONE can build CLEVER AI DELEGATES to help with their work.</p>
                </div>

                <div class="content-section">
                    <h2 class="section-title">🎯 The ABCD Philosophy</h2>
                    <p style="font-size: 1.25rem; font-weight: 600; color: var(--primary-color); margin-bottom: 1rem;">
                        <strong>A</strong>nyone - <strong>B</strong>uilds - <strong>C</strong>lever - <strong>D</strong>elegates
                    </p>
                    <p><strong>The Big Idea:</strong> You don't need to be a tech expert to use AI. Just like you can hire a smart assistant without knowing how their brain works, you can build AI "delegates" that handle tasks for you!</p>
                    <ul class="content-list">
                        <li>Anyone can do this - no coding required</li>
                        <li>Build your own AI helpers step-by-step</li>
                        <li>Clever solutions explained in plain English</li>
                        <li>Delegates that work for you 24/7</li>
                    </ul>
                </div>

                <div class="content-section">
                    <h2 class="section-title">📚 Quick Learnings</h2>
                    <p>Explore AI capabilities from basic to advanced. Use the <strong>Learning</strong> menu above to dive into any topic:</p>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-top: 1.5rem;">
                        <div style="background: var(--content-bg); padding: 1.5rem; border-radius: 12px; border: 2px solid var(--border-color);">
                            <h3 style="color: var(--primary-color); margin-bottom: 0.5rem;">🤖 Text AI (LLMs)</h3>
                            <p style="font-size: 0.95rem; color: var(--text-secondary);">AI that understands and generates text - the foundation of everything else.</p>
                        </div>
                        <div style="background: var(--content-bg); padding: 1.5rem; border-radius: 12px; border: 2px solid var(--border-color);">
                            <h3 style="color: var(--primary-color); margin-bottom: 0.5rem;">📚 Memory (RAG)</h3>
                            <p style="font-size: 0.95rem; color: var(--text-secondary);">Give AI access to your documents and data for informed responses.</p>
                        </div>
                        <div style="background: var(--content-bg); padding: 1.5rem; border-radius: 12px; border: 2px solid var(--border-color);">
                            <h3 style="color: var(--primary-color); margin-bottom: 0.5rem;">🎯 Agentic AI</h3>
                            <p style="font-size: 0.95rem; color: var(--text-secondary);">Autonomous AI that plans, uses tools, and executes complex tasks.</p>
                        </div>
                        <div style="background: var(--content-bg); padding: 1.5rem; border-radius: 12px; border: 2px solid var(--border-color);">
                            <h3 style="color: var(--primary-color); margin-bottom: 0.5rem;">🚀 Advanced</h3>
                            <p style="font-size: 0.95rem; color: var(--text-secondary);">AI that can see and control computers like a human.</p>
                        </div>
                    </div>
                </div>

                <div class="content-section" style="text-align: center; margin-top: 3rem;">
                    <h2 class="section-title" style="border: none; padding: 0;">🚀 Ready to Start Learning?</h2>
                    <p style="font-size: 1.125rem; margin-bottom: 1.5rem;">Explore AI capabilities from basic to advanced. Everything is explained in simple terms with real examples!</p>
                </div>
            </div>
        `
    },

    about: {
        title: 'About ABCD of AI',
        content: `
            <h1 class="content-title">About ABCD of AI</h1>
            <p class="content-description">Making AI accessible to everyone, regardless of technical background</p>

            <div class="content-section">
                <h2 class="section-title">🎯 Our Mission</h2>
                <h3 style="font-size: 1.25rem; font-weight: 600; color: var(--primary-color); margin-bottom: 1rem;">The ABCD Philosophy</h3>
                <p style="font-size: 1.125rem; margin-bottom: 1rem;"><strong>A</strong>nyone - <strong>B</strong>uilds - <strong>C</strong>lever - <strong>D</strong>elegates</p>
                <p>We believe that AI should be accessible to everyone, not just technical experts. Our mission is to explain AI capabilities in plain English, with real-world examples that anyone can understand and use.</p>
                <p style="margin-top: 1rem;">Whether you're a business owner, student, creative professional, or just curious about AI - this platform is for you. We break down complex AI concepts into simple building blocks that anyone can understand.</p>
            </div>

            <div class="content-section">
                <h2 class="section-title">💡 What We Do</h2>
                <h3 style="font-weight: 600; margin-bottom: 0.75rem;">📚 Educational Content</h3>
                <p style="margin-bottom: 1.5rem;">We explain AI capabilities from basic to advanced, using simple language and relatable examples. No technical jargon, no coding required.</p>
                
                <h3 style="font-weight: 600; margin-bottom: 0.75rem;">🔧 Practical Examples</h3>
                <p style="margin-bottom: 1.5rem;">Every concept is illustrated with real-world scenarios that show how AI can help with everyday tasks and business challenges.</p>
                
                <h3 style="font-weight: 600; margin-bottom: 0.75rem;">📰 Latest Updates</h3>
                <p>Stay informed with curated AI news and developments from leading companies and research institutions.</p>
            </div>

            <div class="content-section">
                <h2 class="section-title">🌟 Why ABCD of AI?</h2>
                <p>The AI landscape can be overwhelming with technical terms like LLMs, RAG, MCP, and Agentic AI. We created this platform to:</p>
                <ul class="content-list">
                    <li><strong>Demystify AI:</strong> Explain tough terms with basic examples</li>
                    <li><strong>Build Understanding:</strong> Show how AI capabilities stack like building blocks</li>
                    <li><strong>Empower Everyone:</strong> Help anyone build clever AI delegates for their work</li>
                    <li><strong>Stay Current:</strong> Keep you updated on the latest AI developments</li>
                </ul>
            </div>

            <div class="content-section">
                <h2 class="section-title">📖 What You'll Learn</h2>
                <div style="display: grid; gap: 1.5rem; margin-top: 1rem;">
                    <div style="display: flex; gap: 1rem;">
                        <div style="font-size: 2rem; color: var(--primary-color);">1</div>
                        <div>
                            <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Foundation</h3>
                            <p style="color: var(--text-secondary);">Start with AI that understands and generates text - the building block for everything else.</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <div style="font-size: 2rem; color: var(--primary-color);">2</div>
                        <div>
                            <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Knowledge</h3>
                            <p style="color: var(--text-secondary);">Learn how to give AI access to your documents and data for more informed responses.</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <div style="font-size: 2rem; color: var(--primary-color);">3</div>
                        <div>
                            <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Capabilities</h3>
                            <p style="color: var(--text-secondary);">Discover how AI can use tools, connect to services, and act autonomously.</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <div style="font-size: 2rem; color: var(--primary-color);">4</div>
                        <div>
                            <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Advanced</h3>
                            <p style="color: var(--text-secondary);">Explore cutting-edge AI that can see and control computers like a human.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="content-section">
                <h2 class="section-title">🤝 Join Our Community</h2>
                <p>ABCD of AI is an educational resource built with ❤️ for learners everywhere. We're constantly updating our content with new examples, explanations, and the latest AI news.</p>
                <p style="margin-top: 1rem;"><strong>Have feedback or suggestions?</strong> We'd love to hear from you! This platform grows and improves with community input.</p>
            </div>
        `
    }
};

// ===================================
// LEARNING CONTENT - NESTED STRUCTURE
// ===================================

const learningContent = {
    overview: {
        id: 'overview',
        title: 'Overview',
        icon: '📖',
        content: {
            title: 'AI Learning Hub',
            description: 'Learn to Build AI Agents for Your Use Case',
            sections: [
                {
                    title: '🎯 What This Guide Is About',
                    type: 'text',
                    content: '<p><strong>This guide teaches you HOW to build AI agents for your specific needs.</strong></p><p>We focus on providing practical concepts and implementation guidance rather than deep AI/ML theory. You\'ll learn:</p><ul class="content-list"><li>How to use existing AI tools and services</li><li>How to combine them to create powerful agents</li><li>How to apply them to solve real-world problems</li></ul><p style="margin-top: 1rem;">Think of it like learning to drive a car - you don\'t need to understand the engine to use it effectively. Similarly, you can build amazing AI agents without being an AI researcher!</p>'
                },
                {
                    title: '🗺️ Recommended Learning Path',
                    type: 'text',
                    content: '<p style="font-weight: 600; margin-bottom: 1rem;">Follow this sequence for the best learning experience:</p><div style="display: grid; gap: 1.5rem;"><div style="display: flex; gap: 1rem; align-items: start;"><div style="font-size: 1.5rem;">1️⃣</div><div><h3 style="font-weight: 600; margin-bottom: 0.5rem;">Start with LLMs</h3><p style="color: var(--text-secondary);">Understand the foundation - what LLMs are, how to use them effectively, and their limitations.</p></div></div><div style="display: flex; gap: 1rem; align-items: start;"><div style="font-size: 1.5rem;">2️⃣</div><div><h3 style="font-weight: 600; margin-bottom: 0.5rem;">Learn RAG Systems</h3><p style="color: var(--text-secondary);">Discover how to give AI access to external knowledge and documents for better, grounded responses.</p></div></div><div style="display: flex; gap: 1rem; align-items: start;"><div style="font-size: 1.5rem;">3️⃣</div><div><h3 style="font-weight: 600; margin-bottom: 0.5rem;">Master Agentic AI</h3><p style="color: var(--text-secondary);">Build autonomous systems that can plan, use tools, and take actions to solve complex problems.</p></div></div><div style="display: flex; gap: 1rem; align-items: start;"><div style="font-size: 1.5rem;">4️⃣</div><div><h3 style="font-weight: 600; margin-bottom: 0.5rem;">Explore Advanced Topics</h3><p style="color: var(--text-secondary);">Dive into cutting-edge capabilities like computer use and multi-agent systems.</p></div></div></div>'
                },
                {
                    title: '💡 Why Visual Block Diagrams?',
                    type: 'list',
                    items: [
                        '<strong>👁️ Visual Learning:</strong> Complex concepts become clear when you can see the flow and relationships visually',
                        '<strong>⚡ Quick Understanding:</strong> Grasp ideas faster with diagrams than reading long paragraphs of text',
                        '<strong>🎯 Practical Focus:</strong> Every concept includes real-world examples and use cases you can apply',
                        '<strong>🔄 Interactive:</strong> Hover, click, and explore diagrams to discover more details'
                    ]
                }
            ]
        }
    },

    llm: {
        id: 'llm',
        title: '1. Foundation (LLMs)',
        icon: '🤖',
        hasChildren: true,
        children: [
            {
                id: 'llm-what-is',
                title: 'What is LLM?',
                content: {
                    title: 'Large Language Models (LLMs)',
                    description: 'Understand what LLMs are, how they work, and what you can do with them.',
                    sections: [
                        {
                            title: 'What is an LLM?',
                            type: 'text',
                            content: '<p>A <strong>Large Language Model (LLM)</strong> is an AI system trained on massive amounts of text data to understand and generate human-like language. These models can perform a wide variety of language tasks without being explicitly programmed for each one.</p>'
                        },
                        {
                            title: 'Key Capabilities',
                            type: 'list',
                            items: [
                                '<strong>💬 Natural Language:</strong> Understands context, generates human-like text, supports multiple languages',
                                '<strong>🎯 Versatile:</strong> One model handles many tasks, few-shot learning, adaptable to domains',
                                '<strong>📚 Context Processing:</strong> Processes long conversations, remembers within session, token-based limits'
                            ]
                        },
                        {
                            title: 'How LLMs Generate Text',
                            type: 'text',
                            content: '<p>The step-by-step process from your input to AI-generated output:</p><ol style="list-style: decimal; padding-left: 2rem; margin-top: 1rem;"><li style="margin-bottom: 0.5rem;"><strong>📝 Input Text</strong> - Your prompt or question</li><li style="margin-bottom: 0.5rem;"><strong>🔤 Tokenization</strong> - Text → Tokens (word pieces)</li><li style="margin-bottom: 0.5rem;"><strong>🧮 Analysis</strong> - Pattern matching (neural network)</li><li style="margin-bottom: 0.5rem;"><strong>🎲 Prediction</strong> - Next token (probability-based)</li><li style="margin-bottom: 0.5rem;"><strong>✨ Output</strong> - Generated response</li></ol>'
                        },
                        {
                            title: 'What You Can Do With LLMs',
                            type: 'list',
                            items: [
                                '<strong>📝 Content Creation:</strong> Blog posts, marketing copy, social media content, product descriptions, creative writing',
                                '<strong>💬 Conversational AI:</strong> Customer support bots, virtual assistants, FAQ automation, interactive systems',
                                '<strong>🔄 Text Transformation:</strong> Summarization, translation, simplification, tone adjustment, information extraction',
                                '<strong>💻 Code Generation:</strong> Code completion, bug detection & fixing, documentation, algorithm explanation',
                                '<strong>🎓 Education & Tutoring:</strong> Personalized tutoring, practice questions, concept explanation, study guides',
                                '<strong>📊 Data Analysis:</strong> Sentiment analysis, topic modeling, entity extraction, trend identification'
                            ]
                        },
                        {
                            title: '💡 Understanding Tokens',
                            type: 'info',
                            content: 'Tokens are pieces of words that LLMs use to process text. They\'re roughly equivalent to words or word parts. For example: "Hello, world!" ≈ 4 tokens. <strong>Why tokens matter:</strong> APIs charge per token, models have max token counts, affects conversation length and speed. Tip: Be concise in prompts to save tokens and costs!'
                        }
                    ]
                }
            },
            {
                id: 'llm-best-practices',
                title: 'Best Practices',
                content: {
                    title: 'LLM Best Practices',
                    description: 'Learn how to use Large Language Models effectively through prompt engineering, parameter tuning, and optimization strategies.',
                    sections: [
                        {
                            title: 'The Art of Prompt Engineering',
                            type: 'text',
                            content: '<p>Prompt engineering is the practice of crafting effective inputs to get the best outputs from LLMs. A well-designed prompt can dramatically improve response quality, accuracy, and relevance.</p>'
                        },
                        {
                            title: 'Core Principles',
                            type: 'list',
                            items: [
                                '<strong>📚 Give Context:</strong> Background info, target audience, purpose/goal',
                                '<strong>💡 Use Examples:</strong> Show desired format, few-shot learning, demonstrate style',
                                '<strong>📏 Set Constraints:</strong> Length limits, format requirements, tone/style guide',
                                '<strong>🔄 Iterate:</strong> Refine based on results, test variations, improve over time'
                            ]
                        },
                        {
                            title: 'Prompt Quality Comparison',
                            type: 'text',
                            content: '<div style="display: grid; gap: 1.5rem; margin-top: 1rem;"><div style="background: #fee; padding: 1rem; border-left: 4px solid #f44; border-radius: 4px;"><h4 style="color: #c00; margin-bottom: 0.5rem;">❌ Bad Prompt</h4><p style="font-family: monospace; margin-bottom: 0.5rem;">"Write about AI"</p><p style="font-size: 0.9rem; color: #666;"><strong>Problems:</strong> Too vague, no context, no constraints, unclear goal</p></div><div style="background: #efe; padding: 1rem; border-left: 4px solid #4a4; border-radius: 4px;"><h4 style="color: #060; margin-bottom: 0.5rem;">✓ Good Prompt</h4><p style="font-family: monospace; margin-bottom: 0.5rem;">"Write a 300-word blog post introduction about how AI is transforming healthcare, focusing on diagnostic imaging. Use an informative but accessible tone for a general audience. Include a compelling hook in the first sentence."</p><p style="font-size: 0.9rem; color: #666;"><strong>Strengths:</strong> Specific topic, clear length, defined audience, tone specified, format guidance</p></div></div>'
                        },
                        {
                            title: 'LLM Parameter Controls',
                            type: 'list',
                            items: [
                                '<strong>🌡️ Temperature (0.0-1.0):</strong> Controls randomness. 0.0 = deterministic, 0.3-0.5 = balanced, 0.7-1.0 = creative. Use low for code/facts, high for creative writing.',
                                '<strong>📊 Max Tokens:</strong> Limits response length. Set based on needs, prevents long responses, controls API costs. Example: 500 tokens ≈ 375 words.',
                                '<strong>🎲 Top P (0.0-1.0):</strong> Controls diversity via nucleus sampling. Alternative to temperature. 0.9-1.0 = more varied, 0.1-0.5 = more focused.',
                                '<strong>🔁 Frequency Penalty (-2.0 to 2.0):</strong> Reduces repetition. Positive = less repetition, negative = more repetition. Good for creative writing.'
                            ]
                        },
                        {
                            title: '🛡️ Safety & Ethics Guidelines',
                            type: 'list',
                            items: [
                                '<strong>🔍 Fact Verification:</strong> Always verify critical info, cross-check with sources, don\'t trust blindly - LLMs can hallucinate',
                                '<strong>👁️ Transparency:</strong> Disclose AI-generated content, be clear about limitations, don\'t mislead users',
                                '<strong>⚖️ Bias Awareness:</strong> Training data has biases, review outputs critically, test for fairness',
                                '<strong>🔐 Privacy Protection:</strong> Don\'t share sensitive data, protect user information, follow data regulations'
                            ]
                        }
                    ]
                }
            },
            {
                id: 'llm-problems',
                title: 'Problems & Limitations',
                content: {
                    title: 'LLM Problems & Limitations',
                    description: 'Understanding the fundamental limitations of Large Language Models and how to overcome them.',
                    sections: [
                        {
                            title: 'The Stateless Problem',
                            type: 'text',
                            content: '<p>One of the most fundamental limitations of LLMs is that they are <strong>stateless</strong> - they have no memory between requests. Each interaction is independent, with no built-in way to remember previous conversations.</p><div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 1rem; margin: 1rem 0; border-radius: 4px;"><p style="margin-bottom: 0.5rem;"><strong>Example: The Memory Problem</strong></p><p style="font-size: 0.95rem;"><strong>First Request:</strong> 🤖 "Hello Arpan! How can I help you today?"</p><p style="font-size: 0.95rem; margin-top: 0.5rem;">⏱️ <em>New Request (Stateless)</em></p><p style="font-size: 0.95rem; margin-top: 0.5rem;"><strong>Second Request:</strong> 👤 "What\'s my name?" → 🤖 "I don\'t know your name. Could you tell me?"</p><p style="font-size: 0.9rem; color: #856404; margin-top: 0.5rem;">❌ <strong>Why This Happens:</strong> Each request is independent. The LLM doesn\'t remember previous conversations!</p></div>'
                        },
                        {
                            title: '🚫 Core LLM Limitations',
                            type: 'list',
                            items: [
                                '<strong>🧠 No Memory:</strong> Stateless by design, forgets between requests, no persistent storage',
                                '<strong>📅 Knowledge Cutoff:</strong> Training data has end date, no current events, outdated information',
                                '<strong>🌐 No Internet Access:</strong> Cannot browse web, no real-time data, isolated from APIs',
                                '<strong>🎭 Hallucinations:</strong> Makes up facts, sounds confident, hard to detect',
                                '<strong>🚫 No Actions:</strong> Cannot execute code, no system access, text output only'
                            ]
                        },
                        {
                            title: '🔧 Problems & Solutions',
                            type: 'text',
                            content: '<div style="display: grid; gap: 1.5rem; margin-top: 1rem;"><div style="border: 2px solid var(--border-color); border-radius: 8px; padding: 1.5rem;"><h4 style="color: #c00; margin-bottom: 0.5rem;">❌ Problem: Knowledge Cutoff</h4><p style="margin-bottom: 1rem; color: var(--text-secondary);">LLMs only know information up to their training date. Cannot answer questions about recent events, new research, or current data.</p><h4 style="color: #060; margin-bottom: 0.5rem;">✓ Solution: RAG (Retrieval-Augmented Generation)</h4><p style="color: var(--text-secondary);">Connect LLM to external knowledge bases, documents, or databases. The system retrieves relevant, up-to-date information and provides it to the LLM.</p></div><div style="border: 2px solid var(--border-color); border-radius: 8px; padding: 1.5rem;"><h4 style="color: #c00; margin-bottom: 0.5rem;">❌ Problem: No Real-Time Data</h4><p style="margin-bottom: 1rem; color: var(--text-secondary);">Cannot access live information like weather, stock prices, sports scores, or current news.</p><h4 style="color: #060; margin-bottom: 0.5rem;">✓ Solution: Tool Calling / Function Calling</h4><p style="color: var(--text-secondary);">Give LLMs access to APIs and external tools. The LLM can call functions to fetch real-time data, query databases, or access web services.</p></div><div style="border: 2px solid var(--border-color); border-radius: 8px; padding: 1.5rem;"><h4 style="color: #c00; margin-bottom: 0.5rem;">❌ Problem: Hallucinations</h4><p style="margin-bottom: 1rem; color: var(--text-secondary);">LLMs may generate plausible-sounding but completely false information, especially when uncertain.</p><h4 style="color: #060; margin-bottom: 0.5rem;">✓ Solution: RAG + Verification + Grounding</h4><p style="color: var(--text-secondary);">Use RAG to ground responses in real documents, implement fact-checking steps, ask LLM to cite sources, use lower temperature for factual tasks.</p></div></div>'
                        },
                        {
                            title: '💡 Key Takeaways',
                            type: 'list',
                            items: [
                                '<strong>🎯 Know the Limits:</strong> Understanding what LLMs cannot do helps you design better systems and set realistic expectations',
                                '<strong>🔧 Solutions Exist:</strong> Every major limitation has proven solutions: RAG, tools, agentic systems, and memory management',
                                '<strong>🏗️ Build Hybrid Systems:</strong> Combine LLMs with external tools, databases, and APIs to create powerful, capable AI applications',
                                '<strong>✅ Always Verify:</strong> Implement verification steps, fact-checking, and grounding to ensure accuracy and reliability'
                            ]
                        }
                    ]
                }
            }
        ]
    }
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { siteContent, learningContent };
}