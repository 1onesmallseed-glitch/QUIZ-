// ===== QUIZ DATA =====
const quizQuestions = [
  {
    id: 1,
    question: "Where are you in your business journey?",
    options: [
      { text: "Just starting out / Pre-launch", value: 1 },
      { text: "Early stage (< 6 months)", value: 2 },
      { text: "Growth stage (6-24 months)", value: 3 },
      { text: "Scaling / Mature stage (>24 months)", value: 4 }
    ]
  },
  {
    id: 2,
    question: "What's your primary focus right now?",
    options: [
      { text: "Finding product-market fit", value: 1 },
      { text: "Validating the business model", value: 2 },
      { text: "Growing revenue & customer base", value: 3 },
      { text: "Optimizing operations & profitability", value: 4 }
    ]
  },
  {
    id: 3,
    question: "How many team members do you have?",
    options: [
      { text: "Just you / solo founder", value: 1 },
      { text: "1-3 people", value: 2 },
      { text: "4-10 people", value: 3 },
      { text: "10+ people", value: 4 }
    ]
  },
  {
    id: 4,
    question: "What's your current revenue status?",
    options: [
      { text: "No revenue yet", value: 1 },
      { text: "Pre-revenue (raising/about to launch)", value: 2 },
      { text: "Early revenue (< $100k MRR)", value: 3 },
      { text: "Strong revenue ($100k+ MRR)", value: 4 }
    ]
  },
  {
    id: 5,
    question: "What's your biggest challenge?",
    options: [
      { text: "Validating the idea", value: 1 },
      { text: "Getting initial customers", value: 2 },
      { text: "Scaling to more customers", value: 3 },
      { text: "Building sustainable systems", value: 4 }
    ]
  }
];

// ===== STAGE RESULTS =====
const stageResults = {
  seed: {
    emoji: "🌱",
    title: "Seed Stage",
    subtitle: "Foundation Building",
    description: "You're in the ideation and validation phase. Focus on validating your concept, building an MVP, and finding your first customers. This is about learning, iterating, and proving the core idea works."
  },
  sprout: {
    emoji: "🌿",
    title: "Sprout Stage",
    subtitle: "Early Traction",
    description: "You have initial traction and early customers. Focus on refining your product, building repeatable selling motions, and establishing product-market fit. This stage is about proving repeatability."
  },
  growth: {
    emoji: "🌻",
    title: "Growth Stage",
    subtitle: "Rapid Expansion",
    description: "You've achieved product-market fit and are scaling rapidly. Focus on scaling your operations, building strong systems, and accelerating customer acquisition. This stage is about scaling and efficiency."
  },
  harvest: {
    emoji: "🌾",
    title: "Harvest Stage",
    subtitle: "Mature Operations",
    description: "You have a mature, profitable business with strong operations. Focus on optimizing profitability, exploring new markets, or planning for exit/next chapter. This stage is about maximizing returns."
  }
};

// ===== STATE MANAGEMENT =====
let currentQuestionIndex = 0;
let scores = [0, 0, 0, 0]; // 4 score buckets for different stage scoring
let selectedAnswers = [];

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
  console.log('Quiz app loaded');
});

// ===== CORE FUNCTIONS =====

/**
 * Start the quiz
 */
function startQuiz() {
  console.log('Starting quiz...');
  currentQuestionIndex = 0;
  scores = [0, 0, 0, 0];
  selectedAnswers = [];
  
  document.getElementById('s-intro').style.display = 'none';
  document.getElementById('s-question').style.display = 'block';
  document.getElementById('s-results').style.display = 'none';
  
  displayQuestion();
}

/**
 * Display current question
 */
function displayQuestion() {
  const question = quizQuestions[currentQuestionIndex];
  
  if (!question) {
    console.error('Question not found at index:', currentQuestionIndex);
    showResults();
    return;
  }
  
  try {
    // Update progress
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    
    // Update question number
    document.getElementById('q-number').textContent = 
      `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    
    // Update question text
    document.getElementById('q-text').textContent = question.question;
    
    // Render options
    const optsContainer = document.getElementById('opts');
    optsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
      const optBtn = document.createElement('button');
      optBtn.className = 'opt';
      optBtn.textContent = option.text;
      optBtn.onclick = () => selectOption(index, option.value);
      optsContainer.appendChild(optBtn);
    });
    
    // Hide next button initially
    document.getElementById('btn-next').style.display = 'none';
    
  } catch (error) {
    console.error('Error displaying question:', error);
  }
}

/**
 * Handle option selection
 */
function selectOption(optionIndex, scoreValue) {
  try {
    // Remove previous selection
    const options = document.querySelectorAll('.opt');
    options.forEach(opt => opt.classList.remove('selected'));
    
    // Mark selected
    options[optionIndex].classList.add('selected');
    
    // Store answer
    selectedAnswers[currentQuestionIndex] = scoreValue;
    
    // Add to score (repeat the value across all buckets for now, simplified)
    for (let i = 0; i < scores.length; i++) {
      scores[i] += scoreValue;
    }
    
    // Show next button
    document.getElementById('btn-next').style.display = 'block';
    
    console.log('Option selected:', scoreValue, 'Total scores:', scores);
    
  } catch (error) {
    console.error('Error in selectOption:', error);
  }
}

/**
 * Move to next question or show results
 */
function nextQ() {
  try {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      currentQuestionIndex++;
      displayQuestion();
    } else {
      showResults();
    }
  } catch (error) {
    console.error('Error in nextQ:', error);
  }
}

/**
 * Calculate stage based on scores
 */
function getStage() {
  // Calculate average score
  const avgScore = scores[0] / quizQuestions.length;
  
  console.log('Average score:', avgScore);
  
  if (avgScore <= 1.5) {
    return 'seed';
  } else if (avgScore <= 2.5) {
    return 'sprout';
  } else if (avgScore <= 3.5) {
    return 'growth';
  } else {
    return 'harvest';
  }
}

/**
 * Show results screen
 */
function showResults() {
  try {
    document.getElementById('s-question').style.display = 'none';
    document.getElementById('s-intro').style.display = 'none';
    document.getElementById('s-results').style.display = 'block';
    
    const stage = getStage();
    const result = stageResults[stage];
    
    console.log('Showing results for stage:', stage);
    
    if (!result) {
      console.error('Stage result not found:', stage);
      return;
    }
    
    // Build results HTML
    let resultsHTML = `
      <div class="results-emoji">${result.emoji}</div>
      <h2 class="results-title">${result.title}</h2>
      <p class="results-subtitle">${result.subtitle}</p>
      <div class="results-description">
        ${result.description}
      </div>
      
      <div class="email-box">
        <label class="email-label">Get Your Personalized Report</label>
        <input 
          type="text" 
          id="lead-first-name" 
          class="email-input" 
          placeholder="First Name"
          required
        />
        <input 
          type="email" 
          id="lead-email" 
          class="email-input" 
          placeholder="your@email.com"
          required
        />
        <button class="btn-download" onclick="submitLead('${stage}')">
          Download My Report & PDF
        </button>
      </div>
      
      <button class="btn-gold" onclick="startQuiz()">
        Take Quiz Again
      </button>
      
      <p class="follow-text">
        Follow @1smallseed for everything that comes next
      </p>
    `;
    
    document.getElementById('res-card').innerHTML = resultsHTML;
    
  } catch (error) {
    console.error('Error in showResults:', error);
    alert('Error displaying results. Please try again.');
  }
}

/**
 * Submit lead to Supabase and download PDF
 */
async function submitLead(stage) {
  try {
    // Get form values
    const firstName = document.getElementById('lead-first-name').value.trim();
    const email = document.getElementById('lead-email').value.trim();
    
    // Validate first name
    if (!firstName || firstName.length < 2) {
      console.warn('First name validation failed:', firstName);
      showError('Please enter a valid first name');
      return;
    }
    
    // Validate email
    if (!email || !email.includes('@')) {
      console.warn('Email validation failed:', email);
      showError('Please enter a valid email address');
      return;
    }
    
    console.log('📝 Form data ready:', { firstName, email, stage });
    
    // Make sure Supabase is initialized
    if (typeof supabaseClient === 'undefined') {
      console.error('❌ Supabase client not initialized');
      showError('Supabase connection error. Please refresh and try again.');
      return;
    }
    
    console.log('🔄 Submitting to Supabase...');
    
    // Insert into database - ONLY send fields that exist in the table: first_name, email, stage
    const { data, error } = await supabaseClient
      .from('quiz_leads')
      .insert([
        {
          first_name: firstName,
          email: email,
          stage: stage
        }
      ]);
    
    if (error) {
      console.error('❌ Supabase insert error:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        details: error.details
      });
      showError('Error saving your information: ' + (error.message || 'Unknown error'));
      return;
    }
    
    console.log('✅ Lead submitted successfully!');
    console.log('Database record:', data);
    
    // Trigger PDF download
    downloadPDF();
    
    // Show success message
    showSuccess('Thank you! Your report is downloading...');
    
    // Reset quiz after delay
    setTimeout(() => {
      console.log('🔄 Resetting quiz...');
      startQuiz();
    }, 2000);
    
  } catch (error) {
    console.error('❌ Unexpected error in submitLead:', error);
    console.error('Error stack:', error.stack);
    showError('An unexpected error occurred. Please try again.');
  }
}

/**
 * Download PDF
 */
function downloadPDF() {
  try {
    console.log('Initiating PDF download...');
    
    // Create a simple iframe-based download
    const link = document.createElement('a');
    link.href = 'thankyou.pdf';
    link.download = 'thankyou.pdf';
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('PDF download initiated');
    
  } catch (error) {
    console.error('Error downloading PDF:', error);
    // Don't show error to user - PDF may just not exist
  }
}

/**
 * Show error message
 */
function showError(message) {
  try {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-text';
    errorDiv.textContent = message;
    
    const emailInput = document.getElementById('lead-email');
    if (emailInput) {
      emailInput.parentNode.appendChild(errorDiv);
      
      // Remove after 5 seconds
      setTimeout(() => {
        errorDiv.remove();
      }, 5000);
    }
  } catch (error) {
    console.error('Error showing error message:', error);
    alert(message);
  }
}

/**
 * Show success message
 */
function showSuccess(message) {
  try {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-text';
    successDiv.textContent = message;
    
    const emailInput = document.getElementById('lead-email');
    if (emailInput) {
      emailInput.parentNode.appendChild(successDiv);
      
      // Remove after 3 seconds
      setTimeout(() => {
        successDiv.remove();
      }, 3000);
    }
  } catch (error) {
    console.error('Error showing success message:', error);
  }
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (event) => {
  console.error('Global error caught:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});
