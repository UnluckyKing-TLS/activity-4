// POST Requests Discovery Challenge - JavaScript
// Explore HTTP methods beyond GET: CREATE, UPDATE, DELETE operations
//
// ============================================================================
// STUDENT TODO SUMMARY - Complete these 5 challenges to master POST requests
// ============================================================================
//
// TODO 1: Implement Basic POST Request (Easy - 30 min) ⚠️
//   Location: handleCreatePost() function (~line 137)
//   Skills: fetch() API, HTTP methods, JSON serialization
//   Goal: Send data TO the API to create a new post
//
// TODO 2: Add Form Data Validation (Medium - 45 min) ⚠️
//   Location: handleCreatePost() function (~line 105)
//   Skills: Client-side validation, data sanitization, error handling
//   Goal: Validate user input before sending to API
//
// TODO 3: Enhanced Error Response Handling (Medium - 45 min) ⚠️
//   Location: handleCreatePost() catch block (~line 181)
//   Skills: HTTP status codes, user-friendly error messages
//   Goal: Provide meaningful feedback for different error scenarios
//
// TODO 4: Implement File Upload Simulation (Hard - 60 min) 🚀
//   Location: Before testAllOperations() function (~line 537)
//   Skills: FileReader API, base64 encoding, file validation
//   Goal: Add file attachment capability to post creation
//   Note: This is an EXTENSION challenge for advanced students
//
// TODO 5: Multi-Step Form Workflow (Hard - 90 min) 🚀
//   Location: End of file (~line 639)
//   Skills: State management, progressive disclosure, wizard patterns
//   Goal: Create a 3-step form wizard for better UX
//   Note: This is an EXTENSION challenge for advanced students
//
// ============================================================================
// Estimated Total Time: 3.5 - 5 hours (depending on experience level)
// Required TODOs: 1-3 | Extension TODOs: 4-5
// ============================================================================

// API Configuration - JSONPlaceholder provides a full REST API for testing
const API_BASE = 'https://jsonplaceholder.typicode.com';

// Track operations for logging
let operationCount = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeForms();
    logMessage('Application initialized - Ready for CRUD operations!', 'info');
});

// Tab Management
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;

            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Form Initialization
function initializeForms() {
    // Post Form
    document.getElementById('postForm').addEventListener('submit', handleCreatePost);

    // User Form
    document.getElementById('userForm').addEventListener('submit', handleCreateUser);

    // Comment Form
    document.getElementById('commentForm').addEventListener('submit', handleCreateComment);

    // Update Form
    document.getElementById('updateForm').addEventListener('submit', handleUpdatePost);
}

// DISCOVERY CHALLENGE 1: POST Request Implementation
// Research Question: How do you send data TO an API instead of just getting data?
// Goal: Master HTTP POST requests and data creation

async function handleCreatePost(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    // FORM DATA EXTRACTION - Study this pattern
    const postData = {
        title: document.getElementById('postTitle').value,
        body: document.getElementById('postBody').value,
        userId: parseInt(document.getElementById('postUserId').value)
    };

    // TODO 2: Add Form Data Validation (Medium - 45 min) ⚠️
    // STUDENT: Implement client-side validation before sending to API
    // Success Criteria:
    // - Check if title is empty or less than 3 characters
    // - Check if body is empty or less than 10 characters
    // - Check if userId is a valid number (not NaN)
    // - If validation fails: call logMessage() with error and return early
    // - Use setLoadingState(button, false) before returning
    // Hint: Use .trim() to remove whitespace before checking length
    //
    // YOUR CODE HERE:
    // if (!postData.title.trim() || postData.title.trim().length < 3) {
    //     logMessage('❌ Title must be at least 3 characters', 'error');
    //     setLoadingState(button, false);
    //     return;
    // }
    //
    // if (!postData.body.trim() || postData.body.trim().length < 10) {
    //     logMessage('❌ Body must be at least 10 characters', 'error');
    //     setLoadingState(button, false);
    //     return;
    // }
    //
    // if (isNaN(postData.userId) || postData.userId < 1) {
    //     logMessage('❌ User ID must be a valid positive number', 'error');
    //     setLoadingState(button, false);
    //     return;
    // }

    try {
        logMessage(`🚀 Creating new post: "${postData.title}"`, 'request');

        // TODO 1: Implement Basic POST Request (Easy - 30 min) ⚠️
        // STUDENT: Complete the POST request implementation to create a new post
        // Success Criteria:
        // - Use fetch() with method: 'POST'
        // - Add headers: { 'Content-Type': 'application/json' }
        // - Add body: JSON.stringify(postData)
        // - Check response.ok and throw error if not ok
        // - Parse the response with await response.json()
        // - Store result in a variable to display below
        // Hint: Follow the pattern from handleCreateUser() function (lines 143-155)
        //
        // Research Questions:
        // 1. How is a POST request different from a GET request?
        // 2. What is the 'Content-Type' header and why is it needed?
        // 3. Why do you need JSON.stringify() for the body?
        //
        // YOUR CODE HERE:
        // const response = await fetch(`${API_BASE}/posts`, {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(postData)
        // });
        //
        // if (!response.ok) {
        //     throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        // }
        //
        // const result = await response.json();

        console.log('📨 TODO 1: Implement POST request to create data!');
        console.log('🔬 Research: HTTP methods, headers, JSON serialization');
        console.log('💡 TIP: Look at handleCreateUser() for the complete pattern');

        throw new Error('⚡ TODO 1: Implement the fetch request in handleCreatePost!');

        logMessage(`✅ Post created successfully (ID: ${result.id})`, 'response');
        displayResult('POST', '/posts', result, 'Post created successfully!');

        // Clear form
        document.getElementById('postForm').reset();

    } catch (error) {
        // TODO 3: Enhanced Error Response Handling (Medium - 45 min) ⚠️
        // STUDENT: Implement detailed error handling for different scenarios
        // Success Criteria:
        // - Check if error.message includes 'HTTP' for status code errors
        // - Extract status code from error message (e.g., "HTTP 404" -> 404)
        // - Provide user-friendly messages based on status code:
        //   - 400: "Invalid data format. Check your input."
        //   - 401: "Authentication required."
        //   - 403: "You don't have permission to create posts."
        //   - 404: "API endpoint not found."
        //   - 500: "Server error. Try again later."
        //   - Other: Use original error message
        // - Log the specific error message
        // - Display appropriate result with displayResult()
        // Hint: Use error.message.includes() and parseInt() for status extraction
        //
        // YOUR CODE HERE:
        // let userMessage = error.message;
        //
        // if (error.message.includes('HTTP')) {
        //     const statusCode = parseInt(error.message.match(/\d+/)?.[0]);
        //     switch(statusCode) {
        //         case 400:
        //             userMessage = 'Invalid data format. Check your input.';
        //             break;
        //         case 401:
        //             userMessage = 'Authentication required.';
        //             break;
        //         case 403:
        //             userMessage = 'You don\'t have permission to create posts.';
        //             break;
        //         case 404:
        //             userMessage = 'API endpoint not found.';
        //             break;
        //         case 500:
        //             userMessage = 'Server error. Try again later.';
        //             break;
        //     }
        // }
        //
        // logMessage(`❌ Error creating post: ${userMessage}`, 'error');
        // displayResult('POST', '/posts', { error: userMessage }, 'Failed to create post');

        // Default error handling (replace with your implementation above)
        logMessage(`❌ Error creating post: ${error.message}`, 'error');
        displayResult('POST', '/posts', { error: error.message }, 'Failed to create post');
    } finally {
        setLoadingState(button, false);
    }
}

// Create User Handler
async function handleCreateUser(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    const userData = {
        name: document.getElementById('userName').value,
        username: document.getElementById('userUsername').value,
        email: document.getElementById('userEmail').value,
        phone: document.getElementById('userPhone').value || '',
        website: document.getElementById('userWebsite').value || ''
    };

    try {
        logMessage(`👤 Creating new user: "${userData.name}"`, 'request');

        const response = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        logMessage(`✅ User created successfully (ID: ${result.id})`, 'response');
        displayResult('POST', '/users', result, 'User created successfully!');

        // Clear form
        document.getElementById('userForm').reset();

    } catch (error) {
        logMessage(`❌ Error creating user: ${error.message}`, 'error');
        displayResult('POST', '/users', { error: error.message }, 'Failed to create user');
    } finally {
        setLoadingState(button, false);
    }
}

// Create Comment Handler
async function handleCreateComment(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    const commentData = {
        postId: parseInt(document.getElementById('commentPostId').value),
        name: document.getElementById('commentName').value,
        email: document.getElementById('commentEmail').value,
        body: document.getElementById('commentBody').value
    };

    try {
        logMessage(`💬 Adding comment to post ${commentData.postId}`, 'request');

        const response = await fetch(`${API_BASE}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(commentData)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        logMessage(`✅ Comment added successfully (ID: ${result.id})`, 'response');
        displayResult('POST', '/comments', result, 'Comment added successfully!');

        // Clear form
        document.getElementById('commentForm').reset();

    } catch (error) {
        logMessage(`❌ Error adding comment: ${error.message}`, 'error');
        displayResult('POST', '/comments', { error: error.message }, 'Failed to add comment');
    } finally {
        setLoadingState(button, false);
    }
}

// Load Post for Update
async function loadPostForUpdate() {
    const postId = document.getElementById('updateId').value;

    try {
        logMessage(`📖 Loading post ${postId} for update`, 'request');

        const response = await fetch(`${API_BASE}/posts/${postId}`);

        if (!response.ok) {
            throw new Error(`Post ${postId} not found`);
        }

        const post = await response.json();

        // Fill the update form
        document.getElementById('updateTitle').value = post.title;
        document.getElementById('updateBody').value = post.body;

        logMessage(`✅ Post ${postId} loaded for editing`, 'response');

    } catch (error) {
        logMessage(`❌ Error loading post: ${error.message}`, 'error');
        alert(`Could not load post ${postId}: ${error.message}`);
    }
}

// Update Post Handler
async function handleUpdatePost(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    const postId = document.getElementById('updateId').value;
    const updateData = {
        id: parseInt(postId),
        title: document.getElementById('updateTitle').value,
        body: document.getElementById('updateBody').value,
        userId: 1 // JSONPlaceholder requirement
    };

    try {
        logMessage(`✏️ Updating post ${postId}`, 'request');

        // CONCEPT: HTTP PUT vs POST
        // LEARNING: PUT is for updating existing resources, POST is for creating new ones
        // RESEARCH: What's the difference between PUT and PATCH methods?
        // DEBUGGING TIP: PUT typically requires the complete resource data
        // WATCH OUT: Some APIs use PATCH for partial updates instead of PUT
        const response = await fetch(`${API_BASE}/posts/${postId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        logMessage(`✅ Post ${postId} updated successfully`, 'response');
        displayResult('PUT', `/posts/${postId}`, result, 'Post updated successfully!');

    } catch (error) {
        logMessage(`❌ Error updating post: ${error.message}`, 'error');
        displayResult('PUT', `/posts/${postId}`, { error: error.message }, 'Failed to update post');
    } finally {
        setLoadingState(button, false);
    }
}

// Delete Post
async function deletePost() {
    const postId = document.getElementById('deleteId').value;
    const button = document.querySelector('#manage .btn-danger');

    if (!confirm(`Are you sure you want to delete post ${postId}?`)) {
        return;
    }

    setLoadingState(button, true);

    try {
        logMessage(`🗑️ Deleting post ${postId}`, 'request');

        // CONCEPT: HTTP DELETE Method
        // LEARNING: DELETE removes resources from the server
        // RESEARCH: What status codes indicate successful deletion?
        // UX PRINCIPLE: Always confirm destructive actions with users
        // DEBUGGING TIP: DELETE requests usually don't need a body
        // WATCH OUT: Some APIs return 200, others return 204 for successful deletes
        const response = await fetch(`${API_BASE}/posts/${postId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        logMessage(`✅ Post ${postId} deleted successfully`, 'response');
        displayResult('DELETE', `/posts/${postId}`, { deleted: true, id: postId }, 'Post deleted successfully!');

    } catch (error) {
        logMessage(`❌ Error deleting post: ${error.message}`, 'error');
        displayResult('DELETE', `/posts/${postId}`, { error: error.message }, 'Failed to delete post');
    } finally {
        setLoadingState(button, false);
    }
}

// Example Data Functions
function fillExample(type) {
    switch(type) {
        case 'pokemon':
            document.getElementById('postTitle').value = 'My Epic Pokemon Team Battle';
            document.getElementById('postBody').value = 'Just had an amazing battle with my team of Pikachu, Charmander, and Squirtle! Pikachu\'s speed really made the difference. The strategy of balancing offense and defense from different types worked perfectly. Can\'t wait for the next gym challenge!';
            break;
        case 'recipe':
            document.getElementById('postTitle').value = 'Perfect Chocolate Chip Cookies Recipe';
            document.getElementById('postBody').value = 'Finally perfected my chocolate chip cookie recipe! The secret is browning the butter first and using a mix of brown and white sugar. Bake at 350°F for exactly 12 minutes. The cookies come out crispy on the edges but soft in the middle - absolute perfection!';
            break;
        case 'travel':
            document.getElementById('postTitle').value = 'Amazing Weekend in Tokyo';
            document.getElementById('postBody').value = 'Just got back from an incredible weekend in Tokyo! Visited the Senso-ji Temple, tried authentic ramen in Shibuya, and watched the sunrise from Tokyo Skytree. The cherry blossoms were in full bloom - absolutely magical. Already planning my next trip back!';
            break;
    }
}

// UI Helper Functions
function setLoadingState(button, loading) {
    const textSpan = button.querySelector('.btn-text');
    const loaderSpan = button.querySelector('.btn-loader');

    if (loading) {
        textSpan.style.display = 'none';
        loaderSpan.style.display = 'inline';
        button.disabled = true;
        button.classList.add('loading');
    } else {
        textSpan.style.display = 'inline';
        loaderSpan.style.display = 'none';
        button.disabled = false;
        button.classList.remove('loading');
    }
}

function displayResult(method, endpoint, data, message) {
    const resultsDiv = document.getElementById('results');
    const placeholder = resultsDiv.querySelector('.placeholder');

    if (placeholder) {
        placeholder.remove();
    }

    const resultItem = document.createElement('div');
    resultItem.className = `result-item ${data.error ? 'error' : ''}`;

    const timestamp = new Date().toLocaleTimeString();

    resultItem.innerHTML = `
        <div class="result-header">
            <div>
                <span class="result-method ${method}">${method}</span>
                <strong>${message}</strong>
            </div>
            <span class="result-time">${timestamp}</span>
        </div>
        <div class="result-data">${JSON.stringify(data, null, 2)}</div>
    `;

    resultsDiv.insertBefore(resultItem, resultsDiv.firstChild);

    // Keep only last 10 results
    const results = resultsDiv.querySelectorAll('.result-item');
    if (results.length > 10) {
        results[results.length - 1].remove();
    }
}

function logMessage(message, type = 'info') {
    const logDiv = document.getElementById('networkLog');
    const placeholder = logDiv.querySelector('.placeholder');

    if (placeholder) {
        placeholder.remove();
    }

    const logEntry = document.createElement('div');
    logEntry.className = `log-entry ${type}`;

    const timestamp = new Date().toLocaleTimeString();
    logEntry.textContent = `[${timestamp}] ${message}`;

    logDiv.insertBefore(logEntry, logDiv.firstChild);

    // Keep only last 20 log entries
    const entries = logDiv.querySelectorAll('.log-entry');
    if (entries.length > 20) {
        entries[entries.length - 1].remove();
    }
}

function clearResults() {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '<p class="placeholder">Results will appear here when you perform operations...</p>';

    const logDiv = document.getElementById('networkLog');
    logDiv.innerHTML = '<p class="placeholder">Network requests will be logged here...</p>';
}

// TODO 4: Implement File Upload Simulation (Hard - 60 min) 🚀
// STUDENT: Add file upload handling to the post creation form
// This is an EXTENSION challenge for advanced students
// Success Criteria:
// - Add a new function handleFileUpload() that accepts a File object
// - Convert file to base64 using FileReader API
// - Add the base64 string to postData as 'attachment' property
// - Display file name and size in the UI before upload
// - Show upload progress indicator (simulated)
// - Handle file size validation (max 1MB for this demo)
// - Handle file type validation (only images: .jpg, .png, .gif)
//
// Implementation Guide:
// 1. Create handleFileUpload function:
//    async function handleFileUpload(file) {
//        // Validate file size
//        if (file.size > 1024 * 1024) {
//            throw new Error('File too large. Max 1MB allowed.');
//        }
//
//        // Validate file type
//        const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
//        if (!validTypes.includes(file.type)) {
//            throw new Error('Invalid file type. Only JPG, PNG, GIF allowed.');
//        }
//
//        // Convert to base64
//        return new Promise((resolve, reject) => {
//            const reader = new FileReader();
//            reader.onload = () => resolve(reader.result);
//            reader.onerror = reject;
//            reader.readAsDataURL(file);
//        });
//    }
//
// 2. Add file input to the post form (in index.html):
//    <input type="file" id="postAttachment" accept="image/*">
//
// 3. Modify handleCreatePost to include file data:
//    const fileInput = document.getElementById('postAttachment');
//    if (fileInput?.files[0]) {
//        try {
//            postData.attachment = await handleFileUpload(fileInput.files[0]);
//            logMessage('📎 File attached successfully', 'info');
//        } catch (error) {
//            logMessage(`❌ File upload error: ${error.message}`, 'error');
//            return;
//        }
//    }
//
// Note: JSONPlaceholder won't actually store files, but this demonstrates
// the client-side implementation pattern for file uploads
// YOUR CODE HERE (Add implementation below)

// Utility function for testing multiple operations
async function testAllOperations() {
    console.log('🧪 Running comprehensive CRUD test...');

    try {
        // Test POST
        console.log('Testing POST...');
        const postResponse = await fetch(`${API_BASE}/posts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: 'Test Post',
                body: 'This is a test post',
                userId: 1
            })
        });
        const newPost = await postResponse.json();
        console.log('✅ POST successful:', newPost);

        // Test PUT
        console.log('Testing PUT...');
        const putResponse = await fetch(`${API_BASE}/posts/1`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: 1,
                title: 'Updated Test Post',
                body: 'This post has been updated',
                userId: 1
            })
        });
        const updatedPost = await putResponse.json();
        console.log('✅ PUT successful:', updatedPost);

        // Test DELETE
        console.log('Testing DELETE...');
        const deleteResponse = await fetch(`${API_BASE}/posts/1`, {
            method: 'DELETE'
        });
        console.log('✅ DELETE successful:', deleteResponse.ok);

        console.log('🎉 All CRUD operations working!');

    } catch (error) {
        console.error('❌ Test failed:', error);
    }
}

// TODO 5: Multi-Step Form Workflow (Hard - 90 min) 🚀
// STUDENT: Implement a wizard-style multi-step post creation flow
// This is an EXTENSION challenge for advanced students
// Success Criteria:
// - Create a 3-step form wizard:
//   Step 1: Basic Info (title, userId)
//   Step 2: Content (body text, optional formatting)
//   Step 3: Review & Submit (show preview, allow edits)
// - Add navigation buttons (Next, Previous, Submit)
// - Validate each step before allowing progression
// - Store form data in memory across steps
// - Show progress indicator (Step 1 of 3, Step 2 of 3, etc.)
// - Allow going back to edit previous steps
// - Only submit to API on final step
//
// Implementation Strategy:
//
// 1. Create state management object:
//    const formWizard = {
//        currentStep: 1,
//        totalSteps: 3,
//        formData: {
//            title: '',
//            userId: 1,
//            body: ''
//        },
//
//        nextStep() {
//            if (this.validateStep(this.currentStep)) {
//                this.currentStep++;
//                this.updateUI();
//            }
//        },
//
//        previousStep() {
//            this.currentStep--;
//            this.updateUI();
//        },
//
//        validateStep(step) {
//            switch(step) {
//                case 1:
//                    return this.formData.title.trim().length >= 3;
//                case 2:
//                    return this.formData.body.trim().length >= 10;
//                case 3:
//                    return true; // Review step
//                default:
//                    return false;
//            }
//        },
//
//        updateUI() {
//            // Hide all steps
//            document.querySelectorAll('.form-step').forEach(step => {
//                step.classList.add('hidden');
//            });
//
//            // Show current step
//            document.getElementById(`step${this.currentStep}`).classList.remove('hidden');
//
//            // Update progress
//            document.getElementById('stepIndicator').textContent =
//                `Step ${this.currentStep} of ${this.totalSteps}`;
//
//            // Update buttons
//            document.getElementById('prevBtn').style.display =
//                this.currentStep === 1 ? 'none' : 'inline-block';
//            document.getElementById('nextBtn').style.display =
//                this.currentStep === this.totalSteps ? 'none' : 'inline-block';
//            document.getElementById('submitBtn').style.display =
//                this.currentStep === this.totalSteps ? 'inline-block' : 'none';
//        }
//    };
//
// 2. Add HTML structure (in index.html):
//    <div id="formWizard">
//        <div id="stepIndicator">Step 1 of 3</div>
//
//        <div id="step1" class="form-step">
//            <!-- Step 1 fields -->
//        </div>
//
//        <div id="step2" class="form-step hidden">
//            <!-- Step 2 fields -->
//        </div>
//
//        <div id="step3" class="form-step hidden">
//            <!-- Review/preview -->
//        </div>
//
//        <button id="prevBtn" onclick="formWizard.previousStep()">Previous</button>
//        <button id="nextBtn" onclick="formWizard.nextStep()">Next</button>
//        <button id="submitBtn" onclick="formWizard.submit()" style="display:none">Submit</button>
//    </div>
//
// 3. Benefits of multi-step forms:
//    - Reduces cognitive load for users
//    - Allows for progressive disclosure of information
//    - Better validation at each step
//    - Improved mobile experience
//    - Higher completion rates for complex forms
//
// YOUR CODE HERE (Add implementation below)

// Export for testing (uncomment if needed)
// window.testAllOperations = testAllOperations;