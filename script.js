
        document.addEventListener('DOMContentLoaded', function() {
            // Mood selection
            const moodCards = document.querySelectorAll('.mood-card');
            const findButton = document.getElementById('findButton');
            const resultsSection = document.getElementById('results');
            const songsContainer = document.getElementById('songsContainer');
            
            let selectedMood = null;
            
            // Mood to song mapping (simulated data)
            const moodSongs = {
                happy: [
                    { title: "Happy", artist: "Pharrell Williams", album: "G I R L", icon: "fa-smile" },
                    { title: "Can't Stop the Feeling", artist: "Justin Timberlake", album: "Trolls", icon: "fa-grin" },
                    { title: "Good as Hell", artist: "Lizzo", album: "Cuz I Love You", icon: "fa-laugh" },
                    { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", album: "Uptown Special", icon: "fa-grin-stars" },
                    { title: "Shake It Off", artist: "Taylor Swift", album: "1989", icon: "fa-laugh-beam" }
                ],
                sad: [
                    { title: "Someone Like You", artist: "Adele", album: "21", icon: "fa-sad-tear" },
                    { title: "Fix You", artist: "Coldplay", album: "X&Y", icon: "fa-heart-broken" },
                    { title: "All Too Well", artist: "Taylor Swift", album: "Red", icon: "fa-cry" },
                    { title: "The Night We Met", artist: "Lord Huron", album: "Strange Trails", icon: "fa-frown" },
                    { title: "Skinny Love", artist: "Bon Iver", album: "For Emma, Forever Ago", icon: "fa-dizzy" }
                ],
                energetic: [
                    { title: "Titanium", artist: "David Guetta ft. Sia", album: "Nothing but the Beat", icon: "fa-bolt" },
                    { title: "Can't Hold Us", artist: "Macklemore & Ryan Lewis", album: "The Heist", icon: "fa-fire" },
                    { title: "Stronger", artist: "Kanye West", album: "Late Registration", icon: "fa-fist-raised" },
                    { title: "Thunder", artist: "Imagine Dragons", album: "Evolve", icon: "fa-bolt" },
                    { title: "Eye of the Tiger", artist: "Survivor", album: "Eye of the Tiger", icon: "fa-dragon" }
                ],
                calm: [
                    { title: "Weightless", artist: "Marconi Union", album: "Weightless", icon: "fa-spa" },
                    { title: "Breathe Me", artist: "Sia", album: "Colour the Small One", icon: "fa-water" },
                    { title: "Holocene", artist: "Bon Iver", album: "Bon Iver", icon: "fa-mountain" },
                    { title: "To Build a Home", artist: "The Cinematic Orchestra", album: "Ma Fleur", icon: "fa-home" },
                    { title: "River", artist: "Leon Bridges", album: "Good Thing", icon: "fa-leaf" }
                ],
                focused: [
                    { title: "Clair de Lune", artist: "Claude Debussy", album: "Suite Bergamasque", icon: "fa-brain" },
                    { title: "Gymnopédie No.1", artist: "Erik Satie", album: "Gymnopédies", icon: "fa-microscope" },
                    { title: "Spiegel im Spiegel", artist: "Arvo Pärt", album: "Alina", icon: "fa-atom" },
                    { title: "Momentum", artist: "Robert Rich", album: "Inner Landscapes", icon: "fa-project-diagram" },
                    { title: "Music for Airports 1/1", artist: "Brian Eno", album: "Music for Airports", icon: "fa-satellite" }
                ],
                romantic: [
                    { title: "Perfect", artist: "Ed Sheeran", album: "÷ (Divide)", icon: "fa-heart" },
                    { title: "All of Me", artist: "John Legend", album: "Love in the Future", icon: "fa-kiss-wink-heart" },
                    { title: "Lover", artist: "Taylor Swift", album: "Lover", icon: "fa-heart" },
                    { title: "At Last", artist: "Etta James", album: "At Last!", icon: "fa-heart" },
                    { title: "Make You Feel My Love", artist: "Adele", album: "19", icon: "fa-heart" }
                ]
            };
            
            // Mood selection handler
            moodCards.forEach(card => {
                card.addEventListener('click', function() {
                    // Remove previous selection
                    moodCards.forEach(c => c.classList.remove('selected'));
                    
                    // Add selection to clicked card
                    this.classList.add('selected');
                    
                    // Set selected mood
                    selectedMood = this.dataset.mood;
                    
                    // Enable find button
                    findButton.disabled = false;
                    
                    // Add ripple effect
                    createRipple(this, event);
                });
            });
            
            // Find button handler
            findButton.addEventListener('click', function() {
                if (!selectedMood) return;
                
                // Show loading state
                resultsSection.style.display = 'block';
                songsContainer.innerHTML = `
                    <div class="loading">
                        <div class="spinner"></div>
                        <p>Finding the perfect songs for your mood...</p>
                    </div>
                `;
                
                // Scroll to results
                resultsSection.scrollIntoView({ behavior: 'smooth' });
                
                // Simulate API call delay
                setTimeout(() => {
                    displaySongs(selectedMood);
                }, 1500);
            });
            
            // Display songs based on mood
            function displaySongs(mood) {
                const songs = moodSongs[mood] || [];
                
                // Clear loading state
                songsContainer.innerHTML = '';
                
                // Add each song card
                songs.forEach((song, index) => {
                    const songCard = document.createElement('div');
                    songCard.className = 'song-card';
                    songCard.style.animationDelay = `${index * 0.1}s`;
                    
                    songCard.innerHTML = `
                        <div class="song-image">
                            <i class="fas ${song.icon}"></i>
                        </div>
                        <div class="song-info">
                            <h3 class="song-title">${song.title}</h3>
                            <p class="song-artist">${song.artist}</p>
                            <p class="song-album">${song.album}</p>
                            <div class="song-actions">
                                <button class="play-button">
                                    <i class="fas fa-play"></i> Play
                                </button>
                                <button class="spotify-button">
                                    <i class="fab fa-spotify"></i> Spotify
                                </button>
                            </div>
                        </div>
                    `;
                    
                    songsContainer.appendChild(songCard);
                });
                
                // Add event listeners to play buttons
                document.querySelectorAll('.play-button').forEach((button, index) => {
                    button.addEventListener('click', function() {
                        // Simulate playing a song
                        const isPlaying = this.innerHTML.includes('Pause');
                        
                        // Reset all play buttons
                        document.querySelectorAll('.play-button').forEach(btn => {
                            btn.innerHTML = '<i class="fas fa-play"></i> Play';
                        });
                        
                        // Toggle current button
                        if (!isPlaying) {
                            this.innerHTML = '<i class="fas fa-pause"></i> Pause';
                            showNotification(`Now playing: ${songs[index].title} by ${songs[index].artist}`);
                        }
                    });
                });
                
                // Add event listeners to Spotify buttons
                document.querySelectorAll('.spotify-button').forEach((button, index) => {
                    button.addEventListener('click', function() {
                        showNotification(`Opening ${songs[index].title} on Spotify...`);
                    });
                });
            }
            
            // Create ripple effect
            function createRipple(element, event) {
                const ripple = document.createElement('span');
                const rect = element.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = event.clientX - rect.left - size / 2;
                const y = event.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                element.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }
            
            // Show notification
            function showNotification(message) {
                // Remove existing notifications
                const existingNotification = document.querySelector('.notification');
                if (existingNotification) {
                    existingNotification.remove();
                }
                
                // Create notification
                const notification = document.createElement('div');
                notification.className = 'notification';
                notification.textContent = message;
                notification.style.position = 'fixed';
                notification.style.bottom = '20px';
                notification.style.left = '50%';
                notification.style.transform = 'translateX(-50%)';
                notification.style.background = 'rgba(0, 0, 0, 0.8)';
                notification.style.color = 'white';
                notification.style.padding = '15px 25px';
                notification.style.borderRadius = '50px';
                notification.style.zIndex = '1000';
                notification.style.animation = 'slideUp 0.5s ease-out';
                
                document.body.appendChild(notification);
                
                // Remove notification after 3 seconds
                setTimeout(() => {
                    notification.style.animation = 'fadeOut 0.5s ease-out';
                    setTimeout(() => {
                        notification.remove();
                    }, 500);
                }, 3000);
            }
        });
    