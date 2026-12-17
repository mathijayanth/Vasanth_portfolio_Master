/**
 * Dr. Vasanthakumar S, Pharm.D - Professional Medical Writing Portfolio
 * Interactive Architecture & UI Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initFilterTabs();
  initTimelineToggle();
  initWritingSamplesModal();
  initResumeModal();
  initContactInteractions();
  initScrollTop();
  initStatsCounter();
});

/* ==========================================================================
   1. Theme Management (Light default / Dark Mode toggle)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-toggle-icon');
  
  // Default is now the warm cream/purple light theme.
  // Only switch to dark if user previously chose dark.
  const savedTheme = localStorage.getItem('vasanth_theme');
  const currentTheme = savedTheme || 'light';

  applyTheme(currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      
      applyTheme(newTheme);
      localStorage.setItem('vasanth_theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? '🌙 Dark' : '☀️ Light'} Mode`);
    });
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      // Light theme = default CSS, remove attribute so :root variables apply
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'dark') {
      // In dark mode → show sun icon so user can switch back to light
      themeIcon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2"></path>
          <path d="M12 20v2"></path>
          <path d="m4.93 4.93 1.41 1.41"></path>
          <path d="m17.66 17.66 1.41 1.41"></path>
          <path d="M2 12h2"></path>
          <path d="M20 12h2"></path>
          <path d="m6.34 17.66-1.41 1.41"></path>
          <path d="m19.07 4.93-1.41 1.41"></path>
        </svg>`;
      themeToggleBtn.setAttribute('title', 'Switch to Light Theme');
    } else {
      // In light mode → show moon icon so user can switch to dark
      themeIcon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
        </svg>`;
      themeToggleBtn.setAttribute('title', 'Switch to Dark Theme');
    }
  }
}

/* ==========================================================================
   2. Header, Mobile Menu & Scrollspy Navigation
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Header scroll shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    // Scrollspy active indicator
    let currentSection = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });

  // Mobile menu toggle
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-open');
      const isOpen = navMenu.classList.contains('mobile-open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('mobile-open');
      });
    });
  }
}

/* ==========================================================================
   3. Core Competencies & Skills Filter Tabs
   ========================================================================== */
function initFilterTabs() {
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const categories = card.getAttribute('data-category')?.split(' ') || [];
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* ==========================================================================
   4. Professional Career Journey Timeline Switcher
   ========================================================================== */
function initTimelineToggle() {
  const toggleBtns = document.querySelectorAll('.timeline-toggle-btn');
  const timelineViews = document.querySelectorAll('.timeline-view');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetViewId = btn.getAttribute('data-target');

      timelineViews.forEach(view => {
        if (view.id === targetViewId) {
          view.classList.add('active');
        } else {
          view.classList.remove('active');
        }
      });
    });
  });
}

/* ==========================================================================
   5. Interactive Medical Writing Samples Modal & Viewer
   ========================================================================== */
const writingSamplesData = {
  sample1: {
    category: "Scientific Manuscript & Literature Review",
    title: "Assessing the Impact of Ceftazidime–Avibactam on Antimicrobial Resistance and Clinical Outcomes",
    meta: {
      domain: "Infectious Diseases / Clinical Pharmacology",
      targetAudience: "Physicians, Clinical Pharmacists, Microbiologists",
      guidelines: "ICH-GCP, CLSI / EUCAST Breakpoints, PRISMA Standards",
      date: "Postgraduate Research Thesis & Scientific Review"
    },
    content: `
      <div class="sample-article-layout">
        <div class="sample-meta-bar">
          <div class="sample-meta-entry"><strong>Focus Area:</strong> Carbapenem-Resistant Enterobacterales (CRE) & Pseudomonas aeruginosa</div>
          <div class="sample-meta-entry"><strong>Therapeutic Class:</strong> Antipseudomonal Cephalosporin + Novel Non-β-Lactam β-Lactamase Inhibitor</div>
          <div class="sample-meta-entry"><strong>Role:</strong> Lead Investigator, Literature Synthesis & Manuscript Author</div>
        </div>

        <h4 class="sample-section-header">1. Executive Summary & Clinical Rationale</h4>
        <p>The global emergence of multi-drug resistant (MDR) and extensively drug-resistant (XDR) Gram-negative bacilli represents one of modern medicine's most formidable challenges. Specifically, carbapenemase-producing <em>Klebsiella pneumoniae</em> and <em>Pseudomonas aeruginosa</em> have severely compromised first-line β-lactam regimens, forcing reliance on toxic polymyxins (colistin) and aminoglycosides.</p>
        <p>This study evaluates the real-world clinical and microbiological outcomes of <strong>Ceftazidime–Avibactam (CAZ-AVI)</strong> as targeted and empiric therapy. Avibactam restores ceftazidime's activity by covalently and reversibly inhibiting Ambler Class A (KPC), Class C (AmpC), and selected Class D (OXA-48-like) serine β-lactamases, although lacking activity against Class B metallo-β-lactamases (NDM, VIM, IMP).</p>

        <h4 class="sample-section-header">2. Structured Clinical Trial Evidence & Comparative Efficacy</h4>
        <table class="clinical-data-table">
          <thead>
            <tr>
              <th>Indication</th>
              <th>Pivotal Phase III Evidence</th>
              <th>Clinical Cure Rate</th>
              <th>Microbiological Response</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Complicated Intra-Abdominal Infections (cIAI)</strong></td>
              <td>RECLAIM 1 & 2 (w/ Metronidazole)</td>
              <td>82.5% vs 84.9% (Meropenem)</td>
              <td>Non-inferior microbiological resolution</td>
            </tr>
            <tr>
              <td><strong>Complicated Urinary Tract Infections (cUTI / AP)</strong></td>
              <td>RECAPTURE 1 & 2</td>
              <td>90.3% vs 87.8% (Doripenem)</td>
              <td>Statistically non-inferior; higher pathogen clearance in ceftazidime-resistant isolates</td>
            </tr>
            <tr>
              <td><strong>Hospital-Acquired / Ventilator Pneumonia (HAP/VAP)</strong></td>
              <td>REPROVE Study</td>
              <td>68.8% vs 73.0% (Meropenem)</td>
              <td>Favorable 28-day survival and reduced nephrotoxicity vs Colistin baselines</td>
            </tr>
          </tbody>
        </table>

        <h4 class="sample-section-header">3. Pharmacokinetic & Clinical Dosing Considerations</h4>
        <p>CAZ-AVI exhibits time-dependent bactericidal activity (%fT > MIC). Both components are eliminated predominantly unchanged via renal excretion by glomerular filtration. Dosing adjustments based on estimated Creatinine Clearance (CrCl) using the Cockcroft-Gault equation are critical:</p>
        <ul>
          <li><strong>CrCl > 50 mL/min:</strong> Standard regimen 2.5 g (2.0 g ceftazidime / 0.5 g avibactam) IV every 8 hours via 2-hour infusion.</li>
          <li><strong>CrCl 31–50 mL/min:</strong> 1.25 g IV every 8 hours.</li>
          <li><strong>CrCl 16–30 mL/min:</strong> 0.9375 g IV every 12 hours.</li>
          <li><strong>CrCl 6–15 mL/min:</strong> 0.9375 g IV every 24 hours.</li>
          <li><strong>Hemodialysis:</strong> 0.9375 g post-dialysis on dialysis days.</li>
        </ul>

        <h4 class="sample-section-header">4. Scientific Conclusion & Stewardship Impact</h4>
        <p>Ceftazidime–Avibactam serves as a high-potency carbapenem-sparing therapeutic backbone in OXA-48 and KPC-endemic clinical settings. Rigorous antimicrobial stewardship guidelines must govern its dispensing to mitigate emerging resistance driven by blaKPC point mutations (such as D179Y). Prompt microbiological testing and synergy evaluations (e.g., combining with aztreonam for NDM co-producers) are key clinical practice recommendations.</p>
      </div>
    `
  },
  sample2: {
    category: "Healthcare SEO & Digital Medical Content",
    title: "Antimicrobial Resistance (AMR) in 2026: Why Novel β-Lactamase Inhibitor Combinations Matter",
    meta: {
      domain: "Healthcare SEO / Digital Publication",
      targetAudience: "Healthcare Professionals, Medical Directors, Life Science Readers",
      guidelines: "E-E-A-T Medical Content Guidelines, Search Intent Optimization",
      date: "Digital Healthcare Monograph & Blog"
    },
    content: `
      <div class="sample-article-layout">
        <div class="sample-meta-bar">
          <div class="sample-meta-entry"><strong>Primary SEO Keyword:</strong> Novel beta-lactamase inhibitors antimicrobial resistance</div>
          <div class="sample-meta-entry"><strong>Search Intent:</strong> High-intent clinical educational & pharmacological guide</div>
          <div class="sample-meta-entry"><strong>Readability Score:</strong> Flesch-Kincaid Grade 11.2 (Optimized for Clinicians & Biopharma)</div>
        </div>

        <h4 class="sample-section-header">Meta Description</h4>
        <p><em>Discover how next-generation beta-lactamase inhibitors like Avibactam, Vaborbactam, and Relebactam overcome multidrug-resistant pathogens, save lives, and transform antimicrobial stewardship in 2026.</em></p>

        <h4 class="sample-section-header">1. The Silent Pandemic: Antimicrobial Resistance at a Crossroads</h4>
        <p>Antimicrobial resistance (AMR) has ceased to be a future projection—it is an immediate clinical reality. Gram-negative pathogens including carbapenem-resistant <em>Acinetobacter baumannii</em>, <em>Pseudomonas aeruginosa</em>, and carbapenem-resistant <em>Enterobacterales</em> (CRE) routinely push intensive care units to therapeutic dead ends.</p>
        <p>For decades, traditional beta-lactamase inhibitors like clavulanic acid, sulbactam, and tazobactam held the line. However, their structural susceptibility to serine carbapenemases (KPC) and oxacillinases (OXA-48) rendered them powerless against evolved bacterial strains.</p>

        <h4 class="sample-section-header">2. The Biochemical Breakthrough of Non-β-Lactam Inhibitors</h4>
        <p>The dawn of <strong>diazabicyclooctane (DBO)</strong> and <strong>boronic acid</strong> inhibitors marks a paradigm shift:</p>
        <ul>
          <li><strong>Avibactam:</strong> A synthetic DBO molecule that inhibits Ambler Class A, C, and selected D enzymes through a reversible, covalent acylation mechanism without undergoing hydrolytic degradation.</li>
          <li><strong>Vaborbactam:</strong> A cyclic boronic acid pharmacophore engineered specifically to target serine beta-lactamases by mimicking the tetrahedral transition state during lactam ring hydrolysis.</li>
          <li><strong>Relebactam:</strong> A modified DBO core equipped with a piperidine ring to enhance penetration and reduce efflux pump susceptibility in refractory <em>Pseudomonas</em>.</li>
        </ul>

        <h4 class="sample-section-header">3. Key Takeaways for Clinical Practice & SEO Visibility</h4>
        <p>By tailoring clinical content around evidence-based search patterns, healthcare portals can bridge complex hospital protocols into digestible scientific summaries for treating physicians, clinical researchers, and pharmacologists worldwide.</p>
      </div>
    `
  },
  sample3: {
    category: "Community Health & Clinical Survey Synthesis",
    title: "Evaluation of Dependence and Abuse of Over-the-Counter Drugs Among Adults: Cross-Sectional Survey",
    meta: {
      domain: "Public Health / Clinical Pharmacy Practice",
      targetAudience: "Community Pharmacists, Public Health Policy Makers, Patients",
      guidelines: "Good Pharmacy Practice (GPP), STROBE Cross-Sectional Reporting",
      date: "Undergraduate Research Dissertation & Field Survey"
    },
    content: `
      <div class="sample-article-layout">
        <div class="sample-meta-bar">
          <div class="sample-meta-entry"><strong>Study Design:</strong> Cross-Sectional Adult Population Survey</div>
          <div class="sample-meta-entry"><strong>Focus Therapeutic Classes:</strong> Codeine-containing Antitussives, NSAIDs, Antihistamines, Decongestants</div>
          <div class="sample-meta-entry"><strong>Clinical Role:</strong> Survey Formulation, Patient Interviewing, Statistical Frequency Synthesis</div>
        </div>

        <h4 class="sample-section-header">1. Background & Epidemiological Context</h4>
        <p>Over-the-counter (OTC) medications offer accessible symptom relief for millions globally. However, their widespread availability, absence of mandatory prescription barriers, and public perception that "non-prescription equals zero harm" contribute to escalating rates of unmonitored chronic self-medication, psychological dependence, and somatic toxicity.</p>

        <h4 class="sample-section-header">2. Survey Findings & Key Risk Predictors</h4>
        <p>Our cross-sectional study evaluated 450+ adult participants visiting urban and semi-urban community pharmacies. Critical observations included:</p>
        <ul>
          <li><strong>First-Generation Antihistamines & Sedatives:</strong> 28.4% of regular purchasers reported taking chlorpheniramine or diphenhydramine formulations primarily for hypnotic or anxiolytic self-treatment rather than allergic rhinitis.</li>
          <li><strong>Chronic NSAID Overuse:</strong> Over 34% of chronic pain sufferers exceeded recommended daily maximum doses of ibuprofen or paracetamol, unaware of renal hemodynamic risks or gastrointestinal ulceration risk.</li>
          <li><strong>Decongestant Rhinitis Medicamentosa:</strong> Rebound nasal congestion resulting from topical oxymetazoline/xylometazoline usage extending past 5 consecutive days was prevalent in 19.2% of repeat buyers.</li>
        </ul>

        <h4 class="sample-section-header">3. Pharmacist-Led Interventions & Patient Counseling Protocol</h4>
        <p>Community pharmacists occupy the front line in intercepting OTC dependency before irreversible organ pathology occurs. Effective interventions demonstrated in this study include:</p>
        <ol>
          <li>Proactive identification of early re-purchase frequency patterns.</li>
          <li>Targeted questioning regarding underlying chronic stressors or sleep hygiene deficits.</li>
          <li>Clear verbal counseling on maximum duration limits (e.g., maximum 3 days for topical decongestants, 5 days for acute NSAIDs).</li>
          <li>Prompt physician referral for chronic headache, insomnia, or persistent cough.</li>
        </ol>
      </div>
    `
  },
  sample4: {
    category: "Pharmacovigilance & Clinical Protocol",
    title: "Standard Operating Procedure: Adverse Drug Reaction (ADR) Monitoring & PvPI / CDSCO Reporting",
    meta: {
      domain: "Hospital Pharmacovigilance / Clinical Pharmacy",
      targetAudience: "Hospital Staff, Clinical Pharmacists, Clinical Investigators",
      guidelines: "ICH E2A / E2D, Pharmacovigilance Programme of India (PvPI), CDSCO",
      date: "Hospital Clinical Practice Protocol"
    },
    content: `
      <div class="sample-article-layout">
        <div class="sample-meta-bar">
          <div class="sample-meta-entry"><strong>Standard Protocol:</strong> Inpatient ADR Detection, Causality Assessment & Regulatory Submission</div>
          <div class="sample-meta-entry"><strong>Institutions:</strong> ESIC Hospital & Reela Hospitals Clinical Pharmacy Rotations</div>
          <div class="sample-meta-entry"><strong>Causality Scale:</strong> WHO-UMC & Naranjo Adverse Drug Reaction Probability Scale</div>
        </div>

        <h4 class="sample-section-header">1. Objective & Scope</h4>
        <p>To establish a systematic hospital-wide workflow for the early identification, documentation, causality assessment, and regulatory reporting of all suspected Adverse Drug Reactions (ADRs) occurring within inpatient and outpatient departments, ensuring compliance with PvPI (Indian Pharmacopoeia Commission) and CDSCO guidelines.</p>

        <h4 class="sample-section-header">2. The 5-Step Clinical Pharmacovigilance Workflow</h4>
        <ol>
          <li><strong>Signal Detection & Ward Surveillance:</strong> Daily ward rounds by clinical pharmacists conducting active medication chart reviews, monitoring laboratory alerts (e.g., acute serum creatinine surges, transaminase elevations, cytopenias), and consulting treating nursing/medical teams.</li>
          <li><strong>Immediate De-challenge & Clinical Stabilization:</strong> Documenting the immediate cessation or dose alteration of the suspected offending agent and logging timeline to symptom improvement.</li>
          <li><strong>Naranjo Causality Assessment:</strong> Scoring the reaction across 10 validated parameters (previous conclusive reports, temporal sequence, response to de-challenge and re-challenge, alternative etiologies, objective laboratory confirmation) to categorize as <em>Definite, Probable, Possible, or Doubtful</em>.</li>
          <li><strong>Electronic Documentation & Suspected ADR Form:</strong> Completion of the standardized IPC/CDSCO reporting template including patient demographics, concomitant medications with start/stop dates, batch numbers, and exact event description.</li>
          <li><strong>Transmission & Safety Archive:</strong> Submitting to the regional Adverse Drug Monitoring Centre (AMC) within 7 calendar days for Serious ADRs (death, life-threatening, persistent disability, congenital anomaly) or 14 calendar days for non-serious signals.</li>
        </ol>

        <h4 class="sample-section-header">3. Real-World Case Interventions Recorded</h4>
        <p>During hospital clerkships at ESIC Hospital, clinical pharmacist interventions successfully identified and mitigated severe drug-drug interactions (e.g., Clopidogrel + Omeprazole CYP2C19 competitive inhibition; ACE Inhibitor + Potassium-sparing diuretic hyperkalemia; Vancomycin trough level nephrotoxicity), safeguarding inpatient survival.</p>
      </div>
    `
  },
  sample5: {
    category: "Medical Communications & Slide Deck Architecture",
    title: "Clinical Pharmacokinetics & Therapeutics Deck: Optimizing Beta-Lactam Infusion Strategies",
    meta: {
      domain: "Medical Communications / Scientific Presentation",
      targetAudience: "Intensivists, Infectious Disease Fellows, Clinical Pharmacologists",
      guidelines: "IDSA Antimicrobial Guidance, ACCP Pharmacokinetics Standards",
      date: "Scientific Slide Deck & Educational Workshop"
    },
    content: `
      <div class="sample-article-layout">
        <div class="sample-meta-bar">
          <div class="sample-meta-entry"><strong>Deck Structure:</strong> 25-Slide Evidence-Based Clinical Masterclass</div>
          <div class="sample-meta-entry"><strong>Core Concept:</strong> Extended & Continuous Infusion PK/PD Optimization in Critical Care</div>
          <div class="sample-meta-entry"><strong>Target Metric:</strong> 100% fT > MIC and 100% fT > 4-5x MIC in Septic Shock</div>
        </div>

        <h4 class="sample-section-header">Deck Outline & Narrative Architecture</h4>
        <ul>
          <li><strong>Slide 1–4: Pathophysiological Alterations in Sepsis:</strong> Augmented renal clearance (ARC), increased volume of distribution (Vd), capillary leak syndrome, and why standard intermittent boluses result in subtherapeutic trough levels.</li>
          <li><strong>Slide 5–10: The PK/PD Nexus of Beta-Lactams:</strong> Time-dependent bactericidal action (%fT > MIC). Comparison curves of standard 30-min infusions vs. 3-4 hour extended infusions vs. 24-hour continuous infusions.</li>
          <li><strong>Slide 11–16: Clinical Evidence (BLING II & MERCY Trials):</strong> Critical evaluation of all-cause mortality, intensive care length of stay, and microbiological eradication in ventilator-associated pneumonia and bacteremia.</li>
          <li><strong>Slide 17–21: Practical Bedside Implementation:</strong> Reconstitution stability, Y-site physical and chemical compatibility, infusion line dedication, and therapeutic drug monitoring (TDM) protocols.</li>
          <li><strong>Slide 22–25: Key Clinical Recommendations:</strong> Step-by-step algorithm for selecting empiric vs. pathogen-directed infusion regimens based on calculated creatinine clearance and pathogen MIC.</li>
        </ul>
      </div>
    `
  }
};

function initWritingSamplesModal() {
  const modalOverlay = document.getElementById('sample-modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCategory = document.getElementById('modal-sample-category');
  const modalTitle = document.getElementById('modal-sample-title');
  const modalBody = document.getElementById('modal-sample-body');
  const readSampleBtns = document.querySelectorAll('.read-sample-btn');

  if (!modalOverlay) return;

  readSampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const sampleKey = btn.getAttribute('data-sample');
      const sample = writingSamplesData[sampleKey];
      if (!sample) return;

      modalCategory.textContent = sample.category;
      modalTitle.textContent = sample.title;
      modalBody.innerHTML = sample.content;

      openModal(modalOverlay);
    });
  });

  modalCloseBtn?.addEventListener('click', () => closeModal(modalOverlay));

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal(modalOverlay);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal(modalOverlay);
    }
  });
}

/* ==========================================================================
   6. Executive Resume Viewer & Print Modal
   ========================================================================== */
function initResumeModal() {
  const resumeModalOverlay = document.getElementById('resume-modal-overlay');
  const openResumeBtns = document.querySelectorAll('.open-resume-btn');
  const closeResumeBtn = document.getElementById('resume-modal-close-btn');
  const printResumeBtn = document.getElementById('print-resume-btn');

  if (!resumeModalOverlay) return;

  openResumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(resumeModalOverlay);
    });
  });

  closeResumeBtn?.addEventListener('click', () => closeModal(resumeModalOverlay));

  resumeModalOverlay.addEventListener('click', (e) => {
    if (e.target === resumeModalOverlay) closeModal(resumeModalOverlay);
  });

  printResumeBtn?.addEventListener('click', () => {
    window.print();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeModalOverlay.classList.contains('active')) {
      closeModal(resumeModalOverlay);
    }
  });
}

function openModal(modal) {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* ==========================================================================
   7. Contact Interactions, One-Click Copy & Inquiry Form
   ========================================================================== */
function initContactInteractions() {
  // One-click copy buttons
  const copyBtns = document.querySelectorAll('.copy-btn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied "${textToCopy}" to clipboard!`);
      }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copied "${textToCopy}" to clipboard!`);
      });
    });
  });

  // Contact Form
  const contactForm = document.getElementById('portfolio-contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name')?.value.trim();
      const email = document.getElementById('contact-email')?.value.trim();
      const subject = document.getElementById('contact-subject')?.value.trim() || 'Medical Writing Project Inquiry';
      const service = document.getElementById('contact-service')?.value || 'Medical Content Writing';
      const message = document.getElementById('contact-message')?.value.trim();

      if (!name || !email || !message) {
        alert('Please fill in your name, email, and message details.');
        return;
      }

      // Show success feedback
      if (formFeedback) {
        formFeedback.className = 'form-feedback success';
        formFeedback.innerHTML = `
          <strong>Thank you, ${name}!</strong> Your inquiry regarding <em>${service}</em> has been prepared. Opening your email client to send directly to <strong>vasanthresearcher2022@gmail.com</strong>...
        `;
      }

      // Launch mailto
      const mailtoUrl = `mailto:vasanthresearcher2022@gmail.com?subject=${encodeURIComponent(`[Portfolio Inquiry] ${subject} - from ${name}`)}&body=${encodeURIComponent(`Hello Dr. Vasanthakumar,\n\nName: ${name}\nEmail: ${email}\nService Interested: ${service}\n\nProject Details:\n${message}\n\nBest regards,\n${name}`)}`;
      
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 1000);

      contactForm.reset();
    });
  }
}

/* ==========================================================================
   8. Scroll-To-Top Button
   ========================================================================== */
function initScrollTop() {
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   9. Animated Stats Counter
   ========================================================================== */
function initStatsCounter() {
  const statElements = document.querySelectorAll('.stat-num[data-target]');
  if (!statElements.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statElements.forEach(el => {
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          if (isNaN(target)) return;

          let start = 0;
          const duration = 1600;
          const stepTime = Math.max(Math.floor(duration / target), 30);
          const increment = Math.ceil(target / (duration / stepTime));

          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              el.textContent = `${target}${suffix}`;
              clearInterval(timer);
            } else {
              el.textContent = `${start}${suffix}`;
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsContainer = document.querySelector('.hero-stats');
  if (statsContainer) observer.observe(statsContainer);
}

/* ==========================================================================
   10. Toast Feedback Helper
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 6 9 17l-5-5"></path>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}
