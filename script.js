const API_URL = 'https://api.github.com/users/';

const mainContent = document.getElementById('main-content');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const errorMsg = document.getElementById('error-msg');

// Profile Elements
const avatar = document.getElementById('avatar');
const profileName = document.getElementById('name');
const username = document.getElementById('username');
const bio = document.getElementById('bio');
const repos = document.getElementById('repos');
const followers = document.getElementById('followers');
const following = document.getElementById('following');
const userLocation = document.getElementById('location');
const twitter = document.getElementById('twitter');
const blog = document.getElementById('blog');
const company = document.getElementById('company');

// Event Listeners
searchBtn.addEventListener('click', () => {
    if (searchInput.value !== '') {
        getUserData(searchInput.value);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && searchInput.value !== '') {
        getUserData(searchInput.value);
    }
});

// Fetch User Data from GitHub API
async function getUserData(usernameInput) {
    try {
        const response = await fetch(`${API_URL}${usernameInput}`);

        if (!response.ok) {
            throw new Error('User not found');
        }

        const data = await response.json();
        updateProfile(data);
        errorMsg.classList.add('hidden');

    } catch (error) {
        errorMsg.classList.remove('hidden');
        mainContent.classList.add('hidden');
    }
}

// Update DOM with user data
function updateProfile(data) {
    // Show content area with animation
    mainContent.classList.remove('hidden');

    // Force animation restart by removing and re-adding the class
    mainContent.classList.remove('profile-card');
    void mainContent.offsetWidth; // Trigger reflow
    mainContent.classList.add('profile-card');

    avatar.src = data.avatar_url;
    profileName.innerText = data.name || data.login;
    username.innerText = `@${data.login}`;
    username.href = data.html_url;

    bio.innerText = data.bio || 'This profile has no bio.';
    bio.style.opacity = data.bio ? '1' : '0.5';

    repos.innerText = data.public_repos;
    followers.innerText = data.followers;
    following.innerText = data.following;

    updateLink(userLocation, data.location);
    updateLink(twitter, data.twitter_username, `https://twitter.com/${data.twitter_username}`);
    updateLink(blog, data.blog, data.blog, true);
    updateLink(company, data.company);
}

// Helper function to update link states (Not Available vs Active)
function updateLink(element, value, url = '', isLink = false) {
    const parent = element.parentElement;

    if (value && value !== '') {
        parent.classList.remove('not-available');

        if (isLink || url !== '') {
            element.innerText = value;
            element.href = url !== '' ? url : value;
            element.target = '_blank';
        } else {
            element.innerText = value;
        }
    } else {
        parent.classList.add('not-available');
        element.innerText = 'Not Available';
        if (isLink || url !== '') {
            element.href = '#';
            element.removeAttribute('target');
        }
    }
}

// Initial fetch for a default nicely constructed profile
getUserData('octocat');