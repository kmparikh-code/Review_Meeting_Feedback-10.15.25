// Survey data storage
const surveyData = {
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: ''
};

// Initialize the survey
document.addEventListener('DOMContentLoaded', function() {
    initializeButtons();
    initializeForm();
});

// Initialize button click handlers
function initializeButtons() {
    const buttons = document.querySelectorAll('.radio-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            const value = this.getAttribute('data-value');
            
            // Remove selected class from all buttons in this question
            const questionButtons = document.querySelectorAll(`[data-question="${question}"]`);
            questionButtons.forEach(btn => btn.classList.remove('selected'));
            
            // Add selected class to clicked button
            this.classList.add('selected');
            
            // Store the value
            surveyData[question] = value;
        });
    });
}

// Initialize form submission
function initializeForm() {
    const form = document.getElementById('surveyForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect text input value for Q5
        const textInput = document.querySelector('.long-answer');
        surveyData.q5 = textInput.value;
        
        // Log survey data (in production, this would be sent to a server)
        console.log('Survey submitted:', surveyData);
        
        // Hide form and show thank you page
        form.style.display = 'none';
        document.getElementById('thankYouPage').style.display = 'block';
        
        // Scroll to top
        window.scrollTo(0, 0);
    });
}

