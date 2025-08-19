  // <CHANGE> Updated global variables for 100 questions across 2 pages
        // Global variables to track quiz progress
        let answeredQuestions = {};
        let totalQuestions = 100;
        let questionsPerPage = 50;
        
        // ... existing code ...
        
        // Toggle sidebar
        document.getElementById('sidebarToggle').addEventListener('click', function() {
            document.getElementById('sidebar').classList.toggle('active');
            document.querySelector('.overlay').classList.toggle('active');
        });
        
        // Close sidebar when clicking overlay
        document.querySelector('.overlay').addEventListener('click', function() {
            document.getElementById('sidebar').classList.remove('active');
            this.classList.remove('active');
        });
        
        // Function to check answers
        function checkAnswer(element, isCorrect, questionNumber) {
            // Reset all options
            const options = element.parentElement.querySelectorAll('li');
            options.forEach(option => {
                option.classList.remove('correct');
                option.classList.remove('incorrect');
            });
            
            // Highlight selected option
            if (isCorrect) {
                element.classList.add('correct');
            } else {
                element.classList.add('incorrect');
            }
            
            // Show explanation
            const explanation = element.parentElement.nextElementSibling;
            explanation.style.display = 'block';
            
            // Mark question as answered
            const quizContainer = element.closest('.quiz');
            quizContainer.classList.add('answered');
            
            // Track answered question
            if (questionNumber) {
                answeredQuestions[questionNumber] = true;
                
                // Save progress to localStorage
                saveProgress();
            }
            
            // Update progress
            updateProgress();
            
            // Check if all questions on current page are answered
            checkPageCompletion();
        }
        
        // Function to update progress bar and counter
        function updateProgress() {
            const answeredCount = Object.keys(answeredQuestions).length;
            const progressPercent = (answeredCount / totalQuestions) * 100;
            
            // Update progress bar
            document.querySelector('.progress-bar').style.width = progressPercent + '%';
            document.querySelector('.progress-bar').setAttribute('aria-valuenow', progressPercent);
            
            // Update counter
            document.getElementById('answered-count').textContent = answeredCount;
        }
        
        // <CHANGE> Updated page completion check for 2-page structure
        // Function to check if all questions on current page are answered
        function checkPageCompletion() {
            const currentPage = document.querySelector('.page.active');
            const pageNumber = parseInt(currentPage.getAttribute('data-page'));
            const questionsOnPage = currentPage.querySelectorAll('.quiz');
            
            // Count answered questions on this page
            let answeredOnPage = 0;
            questionsOnPage.forEach(quiz => {
                if (quiz.classList.contains('answered')) {
                    answeredOnPage++;
                }
            });
            
            // If all questions on page are answered, move to next page after a short delay
            if (answeredOnPage === questionsOnPage.length && pageNumber < 2) {
                setTimeout(() => {
                    showPage(pageNumber + 1);

                    // Update active class in pagination
                    document.querySelectorAll('.pagination .page-item').forEach(item => {
                        item.classList.remove('active');
                    });
                    document.querySelector(`.pagination .page-item:nth-child(${pageNumber + 1})`).classList.add('active');

                    // Scroll to top of content
                    document.querySelector('.content').scrollTop = 0;
                    window.scrollTo(0, 0);
                }, 1500); // 1.5 second delay before moving to next page
            }
        }
        
        // Pagination functionality
        document.addEventListener('DOMContentLoaded', function() {
            // Show first page by default
            showPage(1);
            
            // Add click event to pagination links
            const paginationLinks = document.querySelectorAll('.pagination .page-link');
            paginationLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Get page number
                    const pageNum = this.getAttribute('data-page');
                    
                    if (pageNum === 'next') {
                        // Get current active page
                        const activePage = document.querySelector('.pagination .active');
                        const nextPage = activePage.nextElementSibling;
                        
                        if (nextPage && nextPage.querySelector('.page-link').getAttribute('data-page') !== 'next') {
                            const nextPageNum = nextPage.querySelector('.page-link').getAttribute('data-page');
                            showPage(nextPageNum);
                            
                            // Update active class
                            activePage.classList.remove('active');
                            nextPage.classList.add('active');
                        } else {
                            // If on last page, go to first page
                            showPage(1);
                            
                            // Update active class
                            activePage.classList.remove('active');
                            document.querySelector('.pagination li:first-child').classList.add('active');
                        }
                    } else {
                        showPage(pageNum);
                        
                        // Update active class
                        document.querySelectorAll('.pagination .page-item').forEach(item => {
                            item.classList.remove('active');
                        });
                        this.parentElement.classList.add('active');
                    }
                    
                    // Scroll to top of content
                    window.scrollTo(0, 0);
                });
            });
            
            // Initialize progress
            updateProgress();
            
            // Check for previously answered questions (if stored in localStorage)
            restoreProgress();
        });
        
        // Function to show specific page
        function showPage(pageNum) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById('page' + pageNum).classList.add('active');
        }
        
        // Function to restore progress from localStorage (if available)
        function restoreProgress() {
            const savedAnswers = localStorage.getItem('percentageQuizAnswers');
            if (savedAnswers) {
                answeredQuestions = JSON.parse(savedAnswers);
                
                // Mark questions as answered in the UI
                Object.keys(answeredQuestions).forEach(questionNum => {
                    const quizElement = document.querySelector(`.quiz[data-question="${questionNum}"]`);
                    if (quizElement) {
                        quizElement.classList.add('answered');
                    }
                });
                
                // Update progress
                updateProgress();
            }
        }
        
        // Save progress to localStorage when answering questions
        function saveProgress() {
            localStorage.setItem('percentageQuizAnswers', JSON.stringify(answeredQuestions));
        }




        