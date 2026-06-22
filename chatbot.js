/* ============================================
   6x6 Builders — Chatbot
   Rule-based, no API needed
   ============================================ */

const chatKnowledge = [
    {
        keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy'],
        answer: "Hey there! 👋 Welcome to 6x6 Builders! I'm here to help you with any questions about our services, pricing, or how to get started. What can I help you with today?"
    },
    {
        keywords: ['service', 'services', 'offer', 'do you do', 'what do you', 'provide'],
        answer: "We offer a wide range of services:\n\n🏠 <b>Home Remodeling</b> — Full renovations\n🎨 <b>Interior Design</b> — Stylish, functional spaces\n🔨 <b>Construction</b> — New builds & additions\n🖌️ <b>Painting & Finishing</b> — Interior & exterior\n🪟 <b>Flooring & Tiling</b> — All types\n⚡ <b>Electrical & Plumbing</b> — Licensed work\n\nWould you like to know more about any of these?"
    },
    {
        keywords: ['price', 'cost', 'how much', 'pricing', 'rates', 'charge', 'fee', 'quote', 'estimate'],
        answer: "Great question! Our pricing depends on the scope and size of your project. We offer <b>free estimates</b> — no obligation!\n\n📞 Call us: (555) 123-4567\n📧 Email: info@6x6builders.com\n\nOr click <b>\"Get a Quote\"</b> in the menu and fill out our form. We'll get back to you within 24 hours!"
    },
    {
        keywords: ['remodel', 'remodeling', 'renovation', 'renovate'],
        answer: "Our remodeling team handles everything from kitchen and bathroom upgrades to complete whole-home transformations. 🏠\n\nWe work with you from design to final finish — every detail covered. Want a free estimate for your remodeling project?"
    },
    {
        keywords: ['kitchen', 'kitchen remodel', 'kitchen renovation'],
        answer: "Kitchen remodels are one of our specialties! 🍳 We handle:\n\n✅ Custom cabinetry\n✅ Countertop installation\n✅ Tile backsplash\n✅ Appliance upgrades\n✅ Lighting & electrical\n\nKitchen remodels typically increase your home's value significantly. Ready to get a free estimate?"
    },
    {
        keywords: ['bathroom', 'bath', 'shower'],
        answer: "We create stunning bathroom transformations! 🚿 Our bathroom services include:\n\n✅ Shower & tub replacement\n✅ Vanity & fixture upgrades\n✅ Custom tile work\n✅ Lighting & ventilation\n✅ Full bathroom additions\n\nWant to schedule a free consultation?"
    },
    {
        keywords: ['interior', 'design', 'designer'],
        answer: "Our interior design team creates beautiful, livable spaces that reflect your personality! 🎨\n\nWe offer full design consultation, furniture layout, color schemes, lighting design, and more. Contact us to schedule a design consultation!"
    },
    {
        keywords: ['floor', 'flooring', 'tile', 'tiling', 'hardwood', 'laminate', 'vinyl'],
        answer: "We install all types of flooring! 🪟\n\n✅ Hardwood\n✅ Luxury Vinyl Plank (LVP)\n✅ Ceramic & Porcelain Tile\n✅ Laminate\n✅ Natural Stone\n\nAll installations come with professional prep and finishing. Get a free flooring estimate today!"
    },
    {
        keywords: ['paint', 'painting', 'color'],
        answer: "Our painting crew delivers flawless results every time! 🖌️\n\n✅ Interior painting\n✅ Exterior painting\n✅ Trim & accent work\n✅ Cabinet refinishing\n✅ Texture & specialty finishes\n\nWe use premium paints and prep every surface properly. Interested in a quote?"
    },
    {
        keywords: ['electric', 'electrical', 'plumb', 'plumbing', 'wiring', 'pipe'],
        answer: "We have licensed electricians and plumbers on our team! ⚡🔧\n\n✅ Panel upgrades\n✅ Outlet & switch installation\n✅ Fixture installation\n✅ Pipe repairs & replacements\n✅ Water heater installation\n\nAll work is code-compliant and inspected. Want to schedule a service call?"
    },
    {
        keywords: ['contact', 'reach', 'call', 'phone', 'number', 'email', 'address', 'location', 'where'],
        answer: "Here's how to reach us! 📬\n\n📞 <b>Phone:</b> (555) 123-4567\n📧 <b>Email:</b> info@6x6builders.com\n📍 <b>Address:</b> 123 Main Street, Your City, ST 12345\n\n🕐 <b>Hours:</b> Mon–Fri 8am–6pm, Sat 9am–4pm\n\nYou can also use our <a href='contact.html' style='color:var(--primary);font-weight:600;'>Contact Form</a> for a free estimate!"
    },
    {
        keywords: ['hour', 'hours', 'open', 'available', 'schedule', 'appointment'],
        answer: "We're available:\n\n🕐 <b>Monday – Friday:</b> 8:00 AM – 6:00 PM\n🕐 <b>Saturday:</b> 9:00 AM – 4:00 PM\n❌ <b>Sunday:</b> Closed\n\nYou can also send us a message anytime through our contact form and we'll reply within 24 hours!"
    },
    {
        keywords: ['how long', 'timeline', 'duration', 'time', 'take', 'finish', 'complete'],
        answer: "Project timelines depend on the scope of work:\n\n⏱️ <b>Small repairs/painting:</b> 1–3 days\n🔨 <b>Bathroom remodel:</b> 1–2 weeks\n🍳 <b>Kitchen remodel:</b> 2–4 weeks\n🏠 <b>Full home renovation:</b> 4–12 weeks\n\nWe'll give you a detailed timeline during your free estimate consultation!"
    },
    {
        keywords: ['license', 'licensed', 'insured', 'insurance', 'certified', 'permit', 'permits'],
        answer: "Absolutely! ✅ 6x6 Builders is:\n\n🏅 Fully <b>licensed</b> and <b>insured</b>\n📋 We pull all necessary <b>permits</b>\n✅ All work meets or exceeds <b>local building codes</b>\n\nYour project is protected from start to finish. Peace of mind guaranteed!"
    },
    {
        keywords: ['free', 'estimate', 'consultation', 'visit', 'assess'],
        answer: "Yes, we offer <b>FREE estimates</b>! 🎉\n\nHere's how it works:\n1️⃣ Contact us or fill out our form\n2️⃣ We schedule a visit at your convenience\n3️⃣ We assess the project and give you a detailed quote\n4️⃣ No pressure, no obligation!\n\nReady to get started? <a href='contact.html' style='color:var(--primary);font-weight:600;'>Request your free estimate →</a>"
    },
    {
        keywords: ['warranty', 'guarantee', 'quality'],
        answer: "We stand behind our work! 💪\n\n✅ <b>1-year workmanship warranty</b> on all projects\n✅ We use only <b>premium materials</b>\n✅ We don't consider a job done until you're 100% satisfied\n\nOur reputation is built on quality and trust. Any issues after completion? We'll make it right!"
    },
    {
        keywords: ['project', 'portfolio', 'work', 'gallery', 'example', 'past'],
        answer: "We've completed 150+ projects and counting! 🏆\n\nCheck out our recent work in the <a href='work.html' style='color:var(--primary);font-weight:600;'>Our Work</a> section — kitchens, bathrooms, full home renovations, and more.\n\nWe'd love to add your project to our portfolio!"
    },
    {
        keywords: ['about', 'company', 'who', 'team', 'history', 'founded', 'years'],
        answer: "6x6 Builders has been transforming homes with craftsmanship and passion for over 10 years! 🏗️\n\n👥 <b>25+ team members</b>\n🏠 <b>150+ projects</b> completed\n⭐ <b>98% client satisfaction</b>\n\nWe built this company on one promise: to exceed your expectations every time. <a href='about.html' style='color:var(--primary);font-weight:600;'>Learn more about us →</a>"
    },
    {
        keywords: ['thank', 'thanks', 'great', 'awesome', 'perfect', 'helpful'],
        answer: "You're very welcome! 😊 It's our pleasure to help.\n\nIf you're ready to start your project, don't hesitate to <a href='contact.html' style='color:var(--primary);font-weight:600;'>get a free estimate</a>. We'd love to bring your vision to life! 🏠"
    },
    {
        keywords: ['bye', 'goodbye', 'see you', 'later', 'take care'],
        answer: "Thanks for chatting with us! 👋 Have a great day!\n\nRemember — we're always here when you're ready to start your project. Don't hesitate to reach out! 🏗️"
    },
    {
        keywords: ['social media','social media account','instagram','facebook','whats app'],
        answer : "Here's our social Media account! 6x6builders in facebook, 6x6builders in ig."
    }
];

const defaultReplies = [
    "That's a great question! I'd recommend reaching out to our team directly for the best answer. 📞 Call us at (555) 123-4567 or <a href='contact.html' style='color:var(--primary);font-weight:600;'>send us a message</a>!",
    "Hmm, I'm not sure about that one! For detailed answers, our team is happy to help. 📧 Email us at info@6x6builders.com or <a href='contact.html' style='color:var(--primary);font-weight:600;'>request a free estimate</a>!",
    "I want to make sure you get the right answer! Please <a href='contact.html' style='color:var(--primary);font-weight:600;'>contact our team</a> or call (555) 123-4567 — we're happy to help with any questions! 😊"
];

function getBotReply(userMessage) {
    const msg = userMessage.toLowerCase().trim();
    for (const item of chatKnowledge) {
        if (item.keywords.some(kw => msg.includes(kw))) {
            return item.answer;
        }
    }
    return defaultReplies[Math.floor(Math.random() * defaultReplies.length)];
}

function initChatbot() {
    // Inject HTML
    const chatHTML = `
    <div class="chat-widget" id="chatWidget">

        <!-- Toggle Button -->
        <button class="chat-toggle" id="chatToggle" aria-label="Open chat">
            <i class="ri-message-3-fill chat-icon-open"></i>
            <i class="ri-close-line chat-icon-close"></i>
            <span class="chat-toggle-label">Let's Chat!</span>
            <span class="chat-badge" id="chatBadge">1</span>
        </button>

        <!-- Chat Window -->
        <div class="chat-window" id="chatWindow">

            <!-- Header -->
            <div class="chat-header">
                <div class="chat-header-info">
                    <div class="chat-avatar">
                        <i class="ri-building-2-fill"></i>
                    </div>
                    <div>
                        <h4>6x6 Builders</h4>
                        <span class="chat-status"><span class="dot"></span> Online now</span>
                    </div>
                </div>
                <button class="chat-close-btn" id="chatCloseBtn" aria-label="Close chat">
                    <i class="ri-close-line"></i>
                </button>
            </div>

            <!-- Messages -->
            <div class="chat-messages" id="chatMessages"></div>

            <!-- Quick Replies -->
            <div class="chat-quick" id="chatQuick">
                <button class="quick-btn" data-msg="What services do you offer?">Our Services</button>
                <button class="quick-btn" data-msg="How much does it cost?">Get a Quote</button>
                <button class="quick-btn" data-msg="How do I contact you?">Contact Info</button>
                <button class="quick-btn" data-msg="How long does a project take?">Timeline</button>
            </div>

            <!-- Input -->
            <div class="chat-input-row">
                <input type="text" id="chatInput" placeholder="Type a message..." autocomplete="off" />
                <button id="chatSend" aria-label="Send message">
                    <i class="ri-send-plane-fill"></i>
                </button>
            </div>

        </div>
    </div>`;

    // Remove old chat-btn if present
    const oldBtn = document.querySelector('.chat-btn');
    if (oldBtn) oldBtn.remove();

    document.body.insertAdjacentHTML('beforeend', chatHTML);

    // Elements
    const widget   = document.getElementById('chatWidget');
    const toggle   = document.getElementById('chatToggle');
    const window_  = document.getElementById('chatWindow');
    const closeBtn = document.getElementById('chatCloseBtn');
    const messages = document.getElementById('chatMessages');
    const input    = document.getElementById('chatInput');
    const sendBtn  = document.getElementById('chatSend');
    const badge    = document.getElementById('chatBadge');
    const quickDiv = document.getElementById('chatQuick');

    let isOpen = false;

    // Add a message bubble
    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `chat-msg ${sender}`;
        div.innerHTML = `<div class="chat-bubble">${text}</div>`;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    // Show typing indicator
    function showTyping() {
        const div = document.createElement('div');
        div.className = 'chat-msg bot typing-indicator-wrapper';
        div.id = 'typingIndicator';
        div.innerHTML = `<div class="chat-bubble typing"><span></span><span></span><span></span></div>`;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    function removeTyping() {
        const t = document.getElementById('typingIndicator');
        if (t) t.remove();
    }

    // Bot responds with delay
    function botReply(userMsg) {
        showTyping();
        setTimeout(() => {
            removeTyping();
            const reply = getBotReply(userMsg);
            addMessage(reply, 'bot');
        }, 900 + Math.random() * 400);
    }

    // Send message
    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;
        addMessage(text, 'user');
        input.value = '';
        botReply(text);
        // Hide quick replies after first message
        quickDiv.style.display = 'none';
    }

    // Open / close
    function openChat() {
        isOpen = true;
        window_.classList.add('open');
        toggle.classList.add('active');
        badge.style.display = 'none';
        input.focus();

        // Welcome message on first open
        if (messages.children.length === 0) {
            setTimeout(() => {
                addMessage("👋 Hi! I'm the <b>6x6 Builders</b> virtual assistant. How can I help you today?<br><br>You can ask me about our services, pricing, timeline, or anything else!", 'bot');
            }, 300);
        }
    }

    function closeChat() {
        isOpen = false;
        window_.classList.remove('open');
        toggle.classList.remove('active');
    }

    toggle.addEventListener('click', () => isOpen ? closeChat() : openChat());
    closeBtn.addEventListener('click', closeChat);

    // Send on button click or Enter
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

    // Quick reply buttons
    quickDiv.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const msg = btn.getAttribute('data-msg');
            addMessage(msg, 'user');
            quickDiv.style.display = 'none';
            botReply(msg);
        });
    });
}

// Run on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
} else {
    initChatbot();
}
