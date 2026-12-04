const CONFIG = {
    fullName: "Gayatri Vijay Dale",
    email: "dalegayatri81@gmail.com",
    linkedin: "https://www.linkedin.com/in/gayatri-dale-4a29012a1",
    github: "https://github.com/dalegayatri81-jpg"
};

const skillsData = [
    { category: "Programming", icon: "fa-solid fa-code", skills: ["Python", "Java"] },
    { category: "Data Science", icon: "fa-solid fa-chart-line", skills: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn", "Basic Machine Learning"] },
    { category: "Database", icon: "fa-solid fa-database", skills: ["SQL", "MySQL"] },
    { category: "Web Technologies", icon: "fa-solid fa-globe", skills: ["HTML", "CSS", "JavaScript", "JDBC"] },
    { category: "Tools & Environment", icon: "fa-solid fa-screwdriver-wrench", skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"] }
];

const projectsData = [
    {
        title: "AI Syllabus-to-Learning Platform",
        status: "In Progress",
        description: "A learning platform where students can upload or enter syllabus content and generate easy-to-understand learning material such as notes and presentations based specifically on the provided syllabus.",
        technologies: ["Python", "FastAPI", "Machine Learning"],
        features: ["Syllabus content ingestion and processing", "Automated note generation aligned with syllabus", "Structured learning output for students"],
        github: "https://github.com/dalegayatri81-jpg/Studywell-Project",
        image: "projects/syllabus-platform.jpg"
    },
    {
        title: "Online Flower Shop",
        status: "Completed",
        description: "A web-based flower shopping project developed during internship at Sumago Infotech Pvt. Ltd.",
        technologies: ["HTML", "CSS", "JavaScript", "Java", "JDBC", "MySQL"],
        features: ["Product browsing and catalog display", "User login and registration", "Cart and wishlist management", "Ordering functionality"],
        github: "https://github.com/dalegayatri81-jpg/online_flower_shop",
        image: "projects/flower-shop.jpg"
    },
    {
        title: "Medicine Reminder",
        status: "Completed",
        description: "Medicine Reminder is a practical application designed to help users remember their medicines by providing medicine schedules, reminder information and an organized way to track medication timings.",
        technologies: ["Python", "Software Development"],
        features: ["Medicine schedule tracking", "Reminder information alerts", "Organized medication timing logs"],
        github: "https://github.com/dalegayatri81-jpg/MedicalReminder",
        image: "projects/medicine-reminder.jpg"
    }
];

const experienceData = [
    {
        role: "Selected for Internship & Incubation Program",
        organization: "Kiran Academy",
        date: "08 September 2026 (Intent Letter)",
        status: "Selected",
        description: "Selected for the 3-month internship training program (Designation: Intern – Java Development / Intern – Python Development). Includes mock interviews, interview preparation, placement assistance, and career guidance.",
        actionButton: { text: "View Intent Letter", link: "certificates/Kiran-Academy-Intent-Letter.pdf" }
    },
    {
        role: "Full Stack Java Intern",
        organization: "Sumago Infotech Pvt. Ltd.",
        date: "01/02/2026 – 13/03/2026",
        status: "Completed",
        description: "Worked on the Online Flower Shop project and gained practical exposure to Java, JDBC, MySQL, HTML, CSS and JavaScript.",
        actionButton: { text: "View Internship Certificate", link: "certificates/Sumago-Java-FullStack-Certificate.jpg" }
    }
];

const certificatesData = [
    {
        title: "Full Stack Development using Java",
        issuer: "Sumago Infotech Pvt. Ltd.",
        date: "01 Jan 2026 - 12 Feb 2026",
        description: "Certificate of completion for 6 weeks Internship Program on Full Stack Development using Java.",
        file: "certificates/Sumago-Java-FullStack-Certificate.jpg"
    },
    {
        title: "Internship Intent Letter",
        issuer: "Kiran Academy",
        date: "08 September 2026",
        description: "Official intent letter confirming selection for the 3-month internship and incubation program.",
        file: "certificates/Kiran-Academy-Intent-Letter.pdf"
    },
    {
        title: "Internal Smart India Hackathon 2026",
        issuer: "SND College of Engineering & RC",
        date: "21 September 2026",
        description: "Participation certificate as a member of team Spring Saviours.",
        file: "certificates/SIH-2026-Certificate.jpg"
    },
    {
        title: "War of Coder - Technofair State Level",
        issuer: "Matoshri Institute of Technology",
        date: "29 January 2024",
        description: "State level competition certificate for participating in War of Coder.",
        file: "certificates/War-of-Coder-Certificate.jpg"
    },
    {
        title: "Entrepreneurship Development Workshop",
        issuer: "GATI (Gokhale's Advanced Training Institute)",
        date: "22 - 24 February 2024",
        description: "Training completion certificate for 3-day Entrepreneurship Development Workshop.",
        file: "certificates/Entrepreneurship-Workshop-Certificate.jpg"
    },
    {
        title: "Employability Skill Training",
        issuer: "Mahindra Pride Classroom / Naandi Foundation",
        date: "27 July 2025",
        description: "Certificate of completion for Employability Skill Training Program.",
        file: "certificates/Mahindra-Pride-Employability-Certificate.jpg"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("hero-linkedin").href = CONFIG.linkedin;
    document.getElementById("contact-linkedin").href = CONFIG.linkedin;
    document.getElementById("contact-linkedin").innerText = CONFIG.linkedin.replace("https://www.", "");
    document.getElementById("contact-email").href = `mailto:${CONFIG.email}`;
    document.getElementById("contact-email").innerText = CONFIG.email;

    const skillsContainer = document.getElementById("skills-container");
    if (skillsContainer) {
        skillsContainer.innerHTML = skillsData.map(group => `
            <div class="p-6 bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm skill-card">
                <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950 flex items-center justify-center text-brand-600 dark:text-brand-400 text-lg">
                        <i class="${group.icon}"></i>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900 dark:text-white">${group.category}</h3>
                </div>
                <div class="flex flex-wrap gap-2">
                    ${group.skills.map(skill => `<span class="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-lg">${skill}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    const projectsContainer = document.getElementById("projects-container");
    if (projectsContainer) {
        projectsContainer.innerHTML = projectsData.map(proj => {
            const statusBadge = proj.status === "In Progress" 
                ? '<span class="px-2.5 py-1 bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-semibold rounded-full">In Progress</span>'
                : '<span class="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-full">Completed</span>';
            
            const githubBtn = proj.github 
                ? `<a href="${proj.github}" target="_blank" class="px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white hover:bg-brand-600 rounded-xl text-sm font-medium transition flex items-center gap-2"><i class="fa-brands fa-github"></i> GitHub</a>`
                : `<span class="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-xl text-sm font-medium cursor-not-allowed">Link will be added</span>`;

            return `
                <div class="bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col justify-between project-card">
                    <div>
                        <div class="h-48 bg-slate-100 dark:bg-slate-900 relative overflow-hidden flex items-center justify-center border-b border-slate-200 dark:border-slate-700">
                            <div class="absolute inset-0 flex flex-col items-center justify-center text-slate-400 bg-slate-100 dark:bg-slate-900">
                                <i class="fa-solid fa-laptop-code text-4xl mb-2"></i>
                                <span class="text-xs font-semibold">${proj.title}</span>
                            </div>
                            <div class="absolute top-3 right-3 z-10">${statusBadge}</div>
                        </div>
                        <div class="p-6">
                            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">${proj.title}</h3>
                            <p class="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed">${proj.description}</p>
                            <div class="mb-4">
                                <h4 class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Technologies</h4>
                                <div class="flex flex-wrap gap-1.5">
                                    ${proj.technologies.map(t => `<span class="px-2.5 py-0.5 bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 text-xs rounded-md font-medium">${t}</span>`).join('')}
                                </div>
                            </div>
                            <div class="mb-6">
                                <h4 class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Key Features</h4>
                                <ul class="text-sm text-slate-600 dark:text-slate-300 space-y-1 list-disc list-inside">
                                    ${proj.features.map(f => `<li>${f}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="p-6 pt-0 flex items-center gap-3">${githubBtn}</div>
                </div>
            `;
        }).join('');
    }

    const experienceContainer = document.getElementById("experience-container");
    if (experienceContainer) {
        experienceContainer.innerHTML = experienceData.map(exp => {
            const statusBadge = exp.status === "Selected"
                ? '<span class="px-2.5 py-1 bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-semibold rounded-full">Selected</span>'
                : '<span class="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-full">Completed</span>';

            const actionBtn = exp.actionButton
                ? `<div class="mt-4"><button onclick="openModal('${exp.actionButton.link}', '${exp.role}')" class="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-xl transition shadow-sm cursor-pointer"><i class="fa-solid fa-file-invoice"></i> ${exp.actionButton.text}</button></div>`
                : '';

            return `
                <div class="p-6 bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm exp-card">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white">${exp.role}</h3>
                        ${statusBadge}
                    </div>
                    <p class="text-brand-600 dark:text-brand-400 font-semibold mb-1">${exp.organization}</p>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mb-3"><i class="fa-regular fa-calendar"></i> ${exp.date}</p>
                    <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">${exp.description}</p>
                    ${actionBtn}
                </div>
            `;
        }).join('');
    }

    const certificatesContainer = document.getElementById("certificates-container");
    if (certificatesContainer) {
        certificatesContainer.innerHTML = certificatesData.map(cert => `
            <div class="p-6 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between cert-card">
                <div>
                    <div class="flex items-center gap-3 mb-4">
                        <div class="w-12 h-12 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 rounded-xl flex items-center justify-center text-xl">
                            <i class="fa-solid fa-certificate"></i>
                        </div>
                        <div>
                            <span class="text-xs text-slate-500 dark:text-slate-400">${cert.issuer} &bull; ${cert.date}</span>
                            <h3 class="text-lg font-bold text-slate-900 dark:text-white">${cert.title}</h3>
                        </div>
                    </div>
                    <p class="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">${cert.description}</p>
                </div>
                <div>
                    <button onclick="openModal('${cert.file}', '${cert.title}')" class="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-sm cursor-pointer">
                        <i class="fa-solid fa-eye"></i> View Certificate
                    </button>
                </div>
            </div>
        `).join('');
    }

    const modalHTML = `
        <div id="cert-modal" class="fixed inset-0 z-50 hidden bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div class="bg-white dark:bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
                <div class="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
                    <h3 id="modal-title" class="text-lg font-bold text-slate-900 dark:text-white">Certificate Viewer</h3>
                    <button onclick="closeModal()" class="p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 rounded-lg">
                        <i class="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>
                <div class="p-4 flex-1 overflow-auto flex items-center justify-center bg-slate-100 dark:bg-slate-950" id="modal-content-area">
                </div>
                <div class="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                    <a id="modal-download-btn" href="#" target="_blank" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-xl transition flex items-center gap-2">
                        <i class="fa-solid fa-download"></i> Open in New Tab / Download
                    </a>
                    <button onclick="closeModal()" class="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-xl transition">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const themeToggleBtn = document.getElementById('theme-toggle');
    const darkIcon = document.getElementById('theme-toggle-dark-icon');
    const lightIcon = document.getElementById('theme-toggle-light-icon');

    const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (currentTheme === 'dark') {
        document.documentElement.classList.add('dark');
        lightIcon.classList.remove('hidden');
    } else {
        document.documentElement.classList.remove('dark');
        darkIcon.classList.remove('hidden');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        if (document.documentElement.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            darkIcon.classList.add('hidden');
            lightIcon.classList.remove('hidden');
        } else {
            localStorage.setItem('theme', 'light');
            lightIcon.classList.add('hidden');
            darkIcon.classList.add('hidden'); // placeholder
            darkIcon.classList.remove('hidden');
        }
    });

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const message = document.getElementById('form-message').value;

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

            window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
        });
    }
});

function openModal(fileUrl, title) {
    const modal = document.getElementById('cert-modal');
    const modalTitle = document.getElementById('modal-title');
    const contentArea = document.getElementById('modal-content-area');
    const downloadBtn = document.getElementById('modal-download-btn');

    modalTitle.innerText = title;
    downloadBtn.href = fileUrl;

    if (fileUrl.endsWith('.pdf')) {
        contentArea.innerHTML = `<iframe src="${fileUrl}" class="w-full h-[70vh] rounded-xl border border-slate-300 dark:border-slate-700 bg-white"></iframe>`;
    } else {
        contentArea.innerHTML = `<img src="${fileUrl}" alt="${title}" class="max-h-[70vh] max-w-full rounded-xl object-contain shadow-md">`;
    }

    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('cert-modal');
    modal.classList.add('hidden');
    document.getElementById('modal-content-area').innerHTML = '';
}
