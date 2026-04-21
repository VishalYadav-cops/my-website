// Data Layer
        const navigationItems = [
            { "label": "Home", "icon": "fas fa-home", "active": true },
            { "label": "Friends", "icon": "fas fa-user-friends" },
            { "label": "Messages", "icon": "fas fa-comments" },
            { "label": "Notifications", "icon": "fas fa-bell" },
            { "label": "Settings", "icon": "fas fa-cog" }
        ];

        const userStats = [
            { "label": "Posts", "value": "12", "icon": "fas fa-pen" },
            { "label": "Friends", "value": "245", "icon": "fas fa-users" },
            { "label": "Likes", "value": "1,234", "icon": "fas fa-heart" }
        ];

        const onlineFriends = [
            { "name": "Rahul", "avatar": "https://picsum.photos/40?random=102", "status": "online" },
            { "name": "Sejal", "avatar": "https://picsum.photos/40?random=103", "status": "online" },
            { "name": "Shubham", "avatar": "https://picsum.photos/40?random=104", "status": "idle" },
            { "name": "David", "avatar": "https://picsum.photos/40?random=105", "status": "online" }
        ];

        const quickLinks = [
            { "label": "My Profile", "icon": "fas fa-user", "href": "#profile" },
            { "label": "Photos", "icon": "fas fa-images", "href": "#photos" },
            { "label": "Events", "icon": "fas fa-calendar", "href": "#events" },
            { "label": "Groups", "icon": "fas fa-users", "href": "#groups" }
        ];

        const trendingTopics = [
            { "topic": "Digital Transformation", "posts": "12.5k posts" },
            { "topic": "Remote Work Culture", "posts": "9.8k posts" },
            { "topic": "AI Ethics", "posts": "7.2k posts" },
            { "topic": "Sustainable Tech", "posts": "5.4k posts" }
        ];

        const notifications = [
            { "text": "Rahul liked your post", "time": "10 min ago", "icon": "fas fa-heart" },
            { "text": "Sejal commented on your photo", "time": "25 min ago", "icon": "fas fa-comment" },
            { "text": "You have 3 new friend requests", "time": "1 hour ago", "icon": "fas fa-user-plus" }
        ];

        const activityFeed = [
            { "text": "David shared a new article", "time": "2 hours ago" },
            { "text": "Emma updated her profile", "time": "3 hours ago" },
            { "text": "New group created: Tech Talks", "time": "5 hours ago" }
        ];

        const footerLinks1 = [
            { "label": "About Us", "href": "#about" },
            { "label": "Careers", "href": "#careers" },
            { "label": "Blog", "href": "#blog" },
            { "label": "Press", "href": "#press" }
        ];

        const footerLinks2 = [
            { "label": "Help Center", "href": "#help" },
            { "label": "Contact Support", "href": "#contact" },
            { "label": "Report Issue", "href": "#report" },
            { "label": "Community Guidelines", "href": "#guidelines" }
        ];

        const footerLinks3 = [
            { "label": "Privacy Policy", "href": "#privacy" },
            { "label": "Terms of Service", "href": "#terms" },
            { "label": "Cookie Policy", "href": "#cookies" },
            { "label": "Data Policy", "href": "#data" }
        ];

        const socialIcons = [
            { "icon": "fab fa-twitter", "href": "#" },
            { "icon": "fab fa-facebook", "href": "#" },
            { "icon": "fab fa-instagram", "href": "#" },
            { "icon": "fab fa-linkedin", "href": "#" }
        ];

        // Posts Data (Initial Posts)
        let posts = [
            {
                "id": 1,
                "user": "Vishal",
                "handle": "@vishy",
                "avatar": "https://picsum.photos/50?random=106",
                "time": "2 hours ago",
                "content": "Just launched my new project! After months of hard work, I'm excited to share this with everyone. The journey has been challenging but incredibly rewarding.",
                "image": "https://picsum.photos/600/400?random=107",
                "likes": 245,
                "comments": 42,
                "isLiked": false
            },
            {
                "id": 2,
                "user": "Tech Insights",
                "handle": "@techinsights",
                "avatar": "https://picsum.photos/50?random=108",
                "time": "5 hours ago",
                "content": "The intersection of AI and creativity is fascinating. We're seeing generative models that can create art, music, and even literature. What does this mean for human creativity?",
                "image": "https://picsum.photos/600/400?random=109",
                "likes": 512,
                "comments": 89,
                "isLiked": false
            },
            {
                "id": 3,
                "user": "Travel Diaries",
                "handle": "@traveldiaries",
                "avatar": "https://picsum.photos/50?random=110",
                "time": "1 day ago",
                "content": "Exploring ancient ruins today. The history and architecture are breathtaking. Every stone tells a story of civilizations that flourished centuries ago.",
                "image": "https://picsum.photos/600/400?random=111",
                "likes": 1200,
                "comments": 156,
                "isLiked": true
            }
        ];

        // Reusable Render Functions
        function renderNavigation(items) {
            return items.map(item => `
                <a href="${item.href || '#'}" class="nav-link ${item.active ? 'active' : ''}">
                    <i class="${item.icon}"></i> ${item.label}
                </a>
            `).join("");
        }

        function renderUserStats(items) {
            return items.map(item => `
                <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px; background-color: #eaeaea; border-radius: 8px; margin-bottom: 10px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i class="${item.icon}" style="color: #4a6fa5;"></i>
                        <span>${item.label}</span>
                    </div>
                    <span style="font-weight: bold;">${item.value}</span>
                </div>
            `).join("");
        }

        function renderOnlineFriends(items) {
            return items.map(item => `
                <div class="friend-item">
                    <img src="${item.avatar}" alt="${item.name}" class="friend-avatar">
                    <div style="flex: 1;">
                        <div class="friend-name">${item.name}</div>
                        <div style="display: flex; align-items: center;">
                            <span class="status-dot"></span>
                            <span style="color: #777; font-size: 12px;">${item.status}</span>
                        </div>
                    </div>
                    <button style="background-color: #4a6fa5; color: white; padding: 5px 10px; border-radius: 4px; border: none; cursor: pointer;">Chat</button>
                </div>
            `).join("");
        }

        function renderQuickLinks(items) {
            return items.map(item => `
                <a href="${item.href}" style="display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: 8px; color: #555; text-decoration: none; transition: background-color 0.3s ease; margin-bottom: 8px;">
                    <i class="${item.icon}" style="color: #4a6fa5;"></i>
                    <span>${item.label}</span>
                </a>
            `).join("");
        }

        function renderTrendingTopics(items) {
            return items.map(item => `
                <div style="padding: 12px; background-color: #f5f7fa; border-radius: 8px; margin-bottom: 10px; cursor: pointer; transition: background-color 0.3s ease;">
                    <div style="font-weight: 500; color: #333;">${item.topic}</div>
                    <div style="color: #777; font-size: 12px;">${item.posts}</div>
                </div>
            `).join("");
        }

        function renderNotifications(items) {
            return items.map(item => `
                <div style="display: flex; align-items: start; gap: 12px; padding: 12px; background-color: #f5f7fa; border-radius: 8px; margin-bottom: 10px;">
                    <i class="${item.icon}" style="color: #4a6fa5; font-size: 16px;"></i>
                    <div style="flex: 1;">
                        <div>${item.text}</div>
                        <div style="color: #777; font-size: 12px;">${item.time}</div>
                    </div>
                </div>
            `).join("");
        }

        function renderActivityFeed(items) {
            return items.map(item => `
                <div style="padding: 12px; background-color: #f5f7fa; border-radius: 8px; margin-bottom: 10px;">
                    <div style="color: #333;">${item.text}</div>
                    <div style="color: #777; font-size: 12px;">${item.time}</div>
                </div>
            `).join("");
        }

        function renderPosts(items) {
            if (items.length === 0) {
                return '<div class="empty-state">No posts yet. Create your first post!</div>';
            }

            return items.map(post => `
                <div class="post-card" data-post-id="${post.id}">
                    <div class="post-header">
                        <div class="post-user">
                            <img src="${post.avatar}" alt="${post.user}" class= "post-avatar">
                            <div class="post-user-info">
                                <div class="post-user-name">${post.user}</div>
                                <div class="post-user-handle">${post.handle}</div>
                            </div>
                        </div>
                        <div class="post-time">${post.time}</div>
                    </div>
                    <div class="post-content">${post.content}</div>
                    ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image" loading="lazy">` : ''}
                    <div class="post-stats">
                        <button class="post-action-btn like-btn ${post.isLiked ? 'liked' : ''}" data-post-id="${post.id}">
                            <i class="${post.isLiked ? 'fas' : 'far'} fa-heart"></i>
                            <span>Like (${post.likes})</span>
                        </button>
                        <button class="post-action-btn">
                            <i class="far fa-comment"></i>
                            <span>Comment (${post.comments})</span>
                        </button>
                        <button class="post-action-btn delete-btn" data-post-id="${post.id}">
                            <i class="fas fa-trash"></i>
                            <span>Delete</span>
                        </button>
                    </div>
                </div>
            `).join("");
        }

        function renderFooterLinks(items, containerId) {
            return items.map(item => `
                <a href="${item.href}" class="footer-link">${item.label}</a>
            `).join("");
        }

        function renderSocialIcons(items) {
            return items.map(item => `
                <a href="${item.href}" style="color: #ddd; margin: 0 10px; font-size: 20px; transition: color 0.3s ease;">
                    <i class="${item.icon}"></i>
                </a>
            `).join("");
        }

        // DOM Initialization
        document.addEventListener('DOMContentLoaded', function() {
            // Render static components
            document.getElementById('nav-links').innerHTML = renderNavigation(navigationItems);
            document.getElementById('user-stats').innerHTML = renderUserStats(userStats);
            document.getElementById('online-friends').innerHTML = renderOnlineFriends(onlineFriends);
            document.getElementById('quick-links').innerHTML = renderQuickLinks(quickLinks);
            document.getElementById('trending-topics').innerHTML = renderTrendingTopics(trendingTopics);
            document.getElementById('notifications').innerHTML = renderNotifications(notifications);
            document.getElementById('activity-feed').innerHTML = renderActivityFeed(activityFeed);
            document.getElementById('footer-links-1').innerHTML = renderFooterLinks(footerLinks1);
            document.getElementById('footer-links-2').innerHTML = renderFooterLinks(footerLinks2);
            document.getElementById('footer-links-3').innerHTML = renderFooterLinks(footerLinks3);
            document.getElementById('social-icons').innerHTML = renderSocialIcons(socialIcons);
            
            // Render posts
            renderPostsContainer();
            
            // Setup event listeners
            setupEventListeners();
        });

        function renderPostsContainer() {
            document.getElementById('posts-container').innerHTML = renderPosts(posts);
        }

        function setupEventListeners() {
            // Create Post Button
            const createPostBtn = document.getElementById('create-post-btn');
            const postContentInput = document.getElementById('post-content');
            const clearPostBtn = document.getElementById('clear-post-btn');

            createPostBtn.addEventListener('click', function() {
                const content = postContentInput.value.trim();
                if (!content) {
                    alert('Please enter some content for your post.');
                    return;
                }

                const newPost = {
                    id: posts.length + 1,
                    user: "Vishal",
                    handle: "@vishy",
                    avatar: "https://picsum.photos/50?random=101",
                    time: "Just now",
                    content: content,
                    image: "",
                    likes: 0,
                    comments: 0,
                    isLiked: false
                };

                posts.unshift(newPost);
                renderPostsContainer();
                postContentInput.value = '';
                
                // Show success message
                showMessage('Post created successfully!', 'success');
            });

            clearPostBtn.addEventListener('click', function() {
                postContentInput.value = '';
            });

            // Event Delegation for Post Actions
            document.addEventListener('click', function(event) {
                const likeBtn = event.target.closest('.like-btn');
                const deleteBtn = event.target.closest('.delete-btn');

                if (likeBtn) {
                    const postId = parseInt(likeBtn.getAttribute('data-post-id'));
                    const post = posts.find(p => p.id === postId);
                    
                    if (post) {
                        post.isLiked = !post.isLiked;
                        post.likes = post.isLiked ? post.likes + 1 : post.likes - 1;
                        
                        const icon = likeBtn.querySelector('i');
                        const span = likeBtn.querySelector('span');
                        
                        if (post.isLiked) {
                            icon.classList.remove('far');
                            icon.classList.add('fas');
                            likeBtn.classList.add('liked');
                        } else {
                            icon.classList.remove('fas');
                            icon.classList.add('far');
                            likeBtn.classList.remove('liked');
                        }
                        
                        span.textContent = `Like (${post.likes})`;
                    }
                }

                if (deleteBtn) {
                    const postId = parseInt(deleteBtn.getAttribute('data-post-id'));
                    const postCard = deleteBtn.closest('.post-card');
                    
                    if (confirm('Are you sure you want to delete this post?')) {
                        posts = posts.filter(p => p.id !== postId);
                        postCard.style.opacity = '0';
                        postCard.style.transform = 'scale(0.9)';
                        
                        setTimeout(() => {
                            renderPostsContainer();
                            showMessage('Post deleted successfully!', 'info');
                        }, 300);
                    }
                }
            });

            // Navigation links smooth scroll
            document.querySelectorAll('a[href^="#"]').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const href = this.getAttribute('href');
                    if (href === '#') return;
                    
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });
        }

        function showMessage(text, type) {
            const message = document.createElement('div');
            message.style.position = 'fixed';
            message.style.top = '20px';
            message.style.right = '20px';
            message.style.padding = '15px 20px';
            message.style.borderRadius = '8px';
            message.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            message.style.zIndex = '1000';
            message.style.fontWeight = '500';
            message.style.transition = 'all 0.3s ease';
            
            if (type === 'success') {
                message.style.backgroundColor = '#4CAF50';
                message.style.color = 'white';
            } else {
                message.style.backgroundColor = '#2196F3';
                message.style.color = 'white';
            }
            
            message.textContent = text;
            document.body.appendChild(message);
            
            setTimeout(() => {
                message.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(message);
                }, 300);
            }, 3000);
        }