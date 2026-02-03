window.onload = () => {
    const noBtn = document.querySelector(".no");
    const yesBtn = document.querySelector(".yes");
    const popup = document.getElementById("popup");
    const bear = document.getElementById("bear");
    const nextScreen = document.getElementById('next-screen');
    const backBtn = document.getElementById('back-btn');

    let hoverCount = 0;
    let echoInterval = null;

    // NO BUTTON RUNS AWAY
    noBtn.addEventListener("mouseenter", () => {
        hoverCount++;

        const randomX = Math.random() * 300 - 150;
        const randomY = Math.random() * 300 - 150;

        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

        if (hoverCount === 3) {
            popup.style.opacity = "1";
        }
    });

    // YES BUTTON: echo "yes" while hovered (continues until clicked)
    function startEcho() {
        if (echoInterval) return;
        const echoContainer = document.getElementById('echo-container') || createEchoContainer();
        echoInterval = setInterval(() => {
            const span = document.createElement('span');
            span.className = 'echo';
            span.textContent = 'yes';

            const rect = yesBtn.getBoundingClientRect();
            const offsetX = (Math.random() - 0.5) * 120; // spread
            const offsetY = (Math.random() - 0.5) * 40;
            span.style.left = `${rect.left + rect.width / 2 + offsetX}px`;
            span.style.top = `${rect.top + rect.height / 2 + offsetY}px`;

            echoContainer.appendChild(span);

            // trigger animation
            requestAnimationFrame(() => span.classList.add('show'));

            // remove after animation
            setTimeout(() => {
                span.classList.remove('show');
                span.addEventListener('transitionend', () => span.remove(), { once: true });
            }, 800);
        }, 200);
    }

    function stopEcho() {
        if (!echoInterval) return;
        clearInterval(echoInterval);
        echoInterval = null;
        const echoContainer = document.getElementById('echo-container');
        if (echoContainer) echoContainer.innerHTML = '';
    }

    function createEchoContainer() {
        const c = document.createElement('div');
        c.id = 'echo-container';
        document.body.appendChild(c);
        return c;
    }

    yesBtn.addEventListener('mouseenter', () => {
        // show bear if present
        if (bear) {
            bear.style.opacity = '1';
            bear.style.transform = 'translateX(-50%) scale(1.1)';
        }
        startEcho();
    });

    // keep echo running until clicked; still hide bear on leave
    yesBtn.addEventListener('mouseleave', () => {
        if (bear) {
            bear.style.opacity = '0';
            bear.style.transform = 'translateX(-50%) scale(1)';
        }
    });

    // Click YES: stop echo and slide to next screen
    yesBtn.addEventListener('click', () => {
        stopEcho();
        document.body.classList.add('show-next');
        if (nextScreen) nextScreen.setAttribute('aria-hidden', 'false');
        // start flower growth sequence on the next screen
        startFlowerSequence();
    });

    // Back button to return
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            // Try to navigate browser history back first
            try { history.back(); } catch (e) { /* ignore */ }

            // Also ensure in-app UI resets (fallback if history.back() doesn't navigate)
            document.body.classList.remove('show-next');
            if (nextScreen) nextScreen.setAttribute('aria-hidden', 'true');
            resetFlowers();
        });
    }

    // FLOWER SEQUENCE
    function startFlowerSequence() {
        // new flow: show full background video, then reveal large neon text sequentially
        const mainText = document.getElementById('main-text');
        const subText = document.getElementById('sub-text');
        const after = document.getElementById('after-msg');
        if (!mainText || !subText || !after) return;

        // ensure background video is set
        setNextVideo('ZiN6VdmgtZA');

        // reset state
        mainText.classList.remove('show');
        subText.classList.remove('show');
        after.classList.remove('show');
        after.setAttribute('aria-hidden', 'true');

        // small delay so the slide animation finishes, then animate texts
        setTimeout(() => {
            mainText.setAttribute('aria-hidden', 'false');
            mainText.classList.add('show');

            // reveal subtitle after main
            setTimeout(() => {
                subText.setAttribute('aria-hidden', 'false');
                subText.classList.add('show');

                // finally show continue message
                setTimeout(() => {
                    after.classList.add('show');
                    after.setAttribute('aria-hidden', 'false');
                }, 700);
            }, 700);
        }, 600);
    }

    // Spawn many tulips across the bottom area as a background field
    // (removed) spawnTulipField - tulip field replaced by video background

    // particles removed: spawnRadialBurst intentionally removed

    // Set the next-screen YouTube background inside #next-video-container
    function setNextVideo(videoId) {
        const container = document.getElementById('next-video-container');
        if (!container) return;
        container.innerHTML = '';
        const iframe = document.createElement('iframe');
        iframe.setAttribute('allow', 'autoplay; fullscreen;');
        iframe.setAttribute('frameborder', '0');
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&modestbranding=1&rel=0&playsinline=1`;
        iframe.style.position = 'absolute';
        iframe.style.left = '50%';
        iframe.style.top = '50%';
        iframe.style.transform = 'translate(-50%, -50%)';
        iframe.style.pointerEvents = 'none';
        container.appendChild(iframe);
    }

    // small flowers removed: spawnSmallFlowers intentionally removed

    function resetFlowers() {
        const mainText = document.getElementById('main-text');
        const subText = document.getElementById('sub-text');
        const after = document.getElementById('after-msg');
        if (mainText) mainText.classList.remove('show');
        if (subText) subText.classList.remove('show');
        if (after) {
            after.classList.remove('show');
            after.setAttribute('aria-hidden', 'true');
        }

        // remove next-screen video and other transient layers
        const nextVid = document.getElementById('next-video-container');
        if (nextVid) nextVid.innerHTML = '';
        const smallLayer = document.getElementById('small-flower-layer');
        if (smallLayer) smallLayer.innerHTML = '';
        const burst = document.getElementById('burst-layer');
        if (burst) burst.innerHTML = '';
        const finalBg = document.getElementById('final-bg');
        if (finalBg) { finalBg.innerHTML = ''; finalBg.style.opacity = '0'; finalBg.setAttribute('aria-hidden','true'); }
    }

    // Continue button handler (placeholder for next actions)
    const continueBtn = document.getElementById('continue-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            // On Continue: show the final background screen (in-app)
            continueBtn.textContent = 'Continuing...';
            showFinalBackground();
        });
    }

    function createFinalScreen() {
        const f = document.createElement('div');
        f.id = 'final-screen';
        f.innerHTML = `
            <div class="final-inner">
                <h3>All set — you continued.</h3>
                <p>Replace this with your next action or redirect.</p>
                <div class="final-controls">
                    <button id="final-back">Back to main</button>
                </div>
            </div>
        `;
        document.body.appendChild(f);

        const fb = document.getElementById('final-back');
        fb.addEventListener('click', () => {
            f.classList.remove('show');
            // return to main UI
            document.body.classList.remove('show-next');
            if (nextScreen) nextScreen.setAttribute('aria-hidden', 'true');
            resetFlowers();
        });

        return f;
    }
    
    // Show the final full-screen background (simple gradient or could be video)
    function showFinalBackground() {
        const final = document.getElementById('final-bg');
        const backBtn = document.getElementById('back-btn');
        const finalBackBtn = document.getElementById('final-back-btn');
        if (!final) return;
        // Hide the second page content
        const nextInner = document.querySelector('.next-inner');
        if (nextInner) nextInner.style.display = 'none';
        // insert a subtle animated gradient (don't clear the rope!)
        final.style.background = 'linear-gradient(120deg, #ffb3d9 0%, #ffc9e3 50%, #ffe0f0 100%)';
        final.style.position = 'relative';
        final.style.inset = 'auto';
        final.style.width = '100%';
        final.style.height = '100%';
        final.style.zIndex = 'auto';
        final.style.opacity = '1';
        final.setAttribute('aria-hidden', 'false');
        final.classList.add('show');

        // hide the back button so user can't go back to first page
        if (backBtn) backBtn.style.display = 'none';

        // Add click handler to final back button with confirmation messages
        if (finalBackBtn) {
            let backClickCount = 0;
            const messages = ['are you sure to go back:(', 'are really sure??', 'okay fine'];

            finalBackBtn.addEventListener('click', () => {
                backClickCount++;

                if (backClickCount < 3) {
                    // Show confirmation message
                    finalBackBtn.textContent = messages[backClickCount - 1];
                    finalBackBtn.style.pointerEvents = 'none';

                    setTimeout(() => {
                        finalBackBtn.style.pointerEvents = 'auto';
                    }, 300);
                } else {
                    // Third click - go back
                    finalBackBtn.textContent = messages[2];

                    setTimeout(() => {
                        // Go back to next screen
                        document.body.classList.remove('show-next');
                        const nextScreen = document.getElementById('next-screen');
                        if (nextScreen) nextScreen.setAttribute('aria-hidden', 'true');
                        final.style.opacity = '0';
                        final.setAttribute('aria-hidden', 'true');
                        setTimeout(() => {
                            final.innerHTML = '';
                            // Reset back button
                            finalBackBtn.textContent = '← Back';
                            backClickCount = 0;
                        }, 800);
                    }, 500);
                }
            });
        }

        // show rope container and add board click handlers
        const ropeContainer = document.getElementById('rope-container');
        if (ropeContainer) {
            ropeContainer.setAttribute('aria-hidden', 'false');

            // Track which boards have been clicked
            let clickedBoards = new Set();

            // Add board click handlers
            const boards = ropeContainer.querySelectorAll('.board');
            boards.forEach((board, index) => {
                // Hover message
                board.addEventListener('mouseenter', () => {
                    let tooltip = document.getElementById('board-tooltip');
                    if (!tooltip) {
                        tooltip = document.createElement('div');
                        tooltip.id = 'board-tooltip';
                        tooltip.className = 'board-tooltip';
                        tooltip.textContent = 'you\'re interested in reading it huh??:P click it';
                        document.body.appendChild(tooltip);
                    }

                    const rect = board.getBoundingClientRect();
                    tooltip.style.left = (rect.left + rect.width / 2) + 'px';
                    tooltip.style.top = (rect.top - 50) + 'px';
                    tooltip.classList.add('show');
                });

                board.addEventListener('mouseleave', () => {
                    const tooltip = document.getElementById('board-tooltip');
                    if (tooltip) {
                        tooltip.classList.remove('show');
                    }
                });

                // Click handler
                board.addEventListener('click', (e) => {
                    e.stopPropagation();

                    // Mark this board as clicked
                    clickedBoards.add(index);

                    // Create heart particles at click location
                    const rect = board.getBoundingClientRect();
                    const clickX = rect.left + rect.width / 2;
                    const clickY = rect.top + rect.height / 2;
                    createHeartParticles(clickX, clickY);

                    // Show overlay
                    overlay.classList.add('show');

                    // create or reuse modal element in body
                    let modal = document.getElementById('board-modal');
                    if (!modal) {
                        modal = document.createElement('div');
                        modal.id = 'board-modal';
                        modal.className = 'board-modal';
                        document.body.appendChild(modal);
                    }

                    // Get the full text content
                    const fullText = board.querySelector('.board-content') ? board.querySelector('.board-content').textContent : '';

                    // Start with empty modal
                    modal.innerHTML = `<div class="modal-inner"><div class="modal-content" id="typing-content"></div></div>`;

                    // show modal
                    modal.classList.add('show');

                    // Start typing animation
                    typeText('typing-content', fullText);

                    // Check if all boards have been clicked
                    if (clickedBoards.size === boards.length) {
                        // Show continue button after a delay
                        setTimeout(() => {
                            showContinueToFourthPageButton();
                        }, 2000);
                    }
                });
            });
        }

        // Add overlay element for expanded boards
        let overlay = document.getElementById('board-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'board-overlay';
            overlay.className = 'board-overlay';
            document.body.appendChild(overlay);
        }

        // clicking overlay closes modal
        overlay.addEventListener('click', () => {
            const modal = document.getElementById('board-modal');
            if (modal) modal.remove();
            overlay.classList.remove('show');
        });

    // stay on the next screen (don't hide it) — just show the final background on top
    }

    // Function to create heart particles
    function createHeartParticles(x, y) {
        const container = document.getElementById('heart-particles-container') || createHeartParticlesContainer();
        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart-particle';
            heart.innerHTML = '❤️';
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            
            container.appendChild(heart);

            // Random angle and velocity
            const angle = Math.random() * Math.PI * 2;
            const speed = 40 + Math.random() * 80;
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed - 80;

            // Animate the heart
            requestAnimationFrame(() => {
                let posX = x;
                let posY = y;
                let velocityX = vx;
                let velocityY = vy;
                const gravity = 0.4;
                let opacity = 1;
                const startTime = Date.now();
                const duration = 1500; // ms

                function animate() {
                    const elapsed = Date.now() - startTime;
                    const progress = elapsed / duration;

                    if (progress >= 1) {
                        heart.remove();
                        return;
                    }

                    velocityY += gravity;
                    posX += velocityX;
                    posY += velocityY;
                    opacity = 1 - progress;

                    heart.style.left = posX + 'px';
                    heart.style.top = posY + 'px';
                    heart.style.opacity = opacity;
                    heart.style.transform = `scale(${1 - progress * 0.6})`;

                    requestAnimationFrame(animate);
                }

                animate();
            });
        }
    }

    function createHeartParticlesContainer() {
        const container = document.createElement('div');
        container.id = 'heart-particles-container';
        document.body.appendChild(container);
        return container;
    }

    // Function to create iloveyou particles
    function createIloveyouParticles(e) {
        const container = document.getElementById('iloveyou-particles-container') || createIloveyouParticlesContainer();
        const letters = 'iloveyou';
        const clickX = e.clientX;
        const clickY = e.clientY;

        for (let i = 0; i < letters.length; i++) {
            const letter = document.createElement('div');
            letter.className = 'iloveyou-letter';
            letter.textContent = letters[i];
            letter.style.left = (clickX + (i - 4) * 30) + 'px';
            letter.style.top = clickY + 'px';
            letter.style.opacity = '1';

            container.appendChild(letter);

            // Animate the letter
            setTimeout(() => {
                letter.style.transform = `translateY(-100px)`;
                letter.style.opacity = '0';
                setTimeout(() => {
                    letter.remove();
                }, 500);
            }, i * 100);
        }
    }

    function createIloveyouParticlesContainer() {
        const container = document.createElement('div');
        container.id = 'iloveyou-particles-container';
        document.body.appendChild(container);
        return container;
    }

    // Create cursor cat for the third page
    function createCursorCat() {
        let cat = document.getElementById('cursor-cat');
        if (!cat) {
            cat = document.createElement('div');
            cat.id = 'cursor-cat';
            const img = document.createElement('img');
            img.src = 'https://upload.wikimedia.org/wikipedia/en/thumb/0/05/Hello_kitty_character_portrait.png/220px-Hello_kitty_character_portrait.png';
            img.style.width = '50px';
            img.style.height = '50px';
            img.style.borderRadius = '50%';
            img.style.imageRendering = 'pixelated';
            cat.appendChild(img);
            document.body.appendChild(cat);
        }

        // Function to update cat position
        function updateCatPosition(e) {
            cat.style.left = e.clientX + 'px';
            cat.style.top = e.clientY + 'px';
        }

        // Add mousemove listener
        document.addEventListener('mousemove', updateCatPosition);

        // Remove cat when leaving the third page
        const finalBg = document.getElementById('final-bg');
        if (finalBg) {
            const observer = new MutationObserver(() => {
                if (!finalBg.classList.contains('show')) {
                    cat.remove();
                    document.removeEventListener('mousemove', updateCatPosition);
                    observer.disconnect();
                }
            });
            observer.observe(finalBg, { attributes: true, attributeFilter: ['class'] });
        }
    }

    // Function to animate typing text
    function typeText(elementId, text) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let index = 0;
        element.textContent = '';

        const typeInterval = setInterval(() => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, 50); // Adjust speed here (milliseconds per character)
    }

    // Function to show continue button to fourth page
    function showContinueToFourthPageButton() {
        // Create the continue button
        const continueBtn = document.createElement('button');
        continueBtn.id = 'continue-to-fourth';
        continueBtn.textContent = 'Continue to Next Page 💕';
        continueBtn.style.cssText = `
            position: fixed;
            bottom: 50px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(45deg, #ff69b4, #ffb3d9);
            color: white;
            border: none;
            border-radius: 25px;
            padding: 15px 30px;
            font-size: 18px;
            font-weight: bold;
            cursor: pointer;
            box-shadow: 0 8px 16px rgba(255, 105, 180, 0.3);
            transition: all 0.3s ease;
            z-index: 1001;
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        `;

        // Add hover effects
        continueBtn.addEventListener('mouseenter', () => {
            continueBtn.style.transform = 'translateX(-50%) translateY(-2px) scale(1.05)';
            continueBtn.style.boxShadow = '0 8px 24px rgba(255, 105, 180, 0.5)';
        });

        continueBtn.addEventListener('mouseleave', () => {
            continueBtn.style.transform = 'translateX(-50%) translateY(0) scale(1)';
            continueBtn.style.boxShadow = '0 8px 16px rgba(255, 105, 180, 0.3)';
        });

        // Add click handler to go to fourth page
        continueBtn.addEventListener('click', () => {
            showFourthPage();
            continueBtn.remove();
        });

        // Add to body and animate in
        document.body.appendChild(continueBtn);
        requestAnimationFrame(() => {
            continueBtn.style.opacity = '1';
            continueBtn.style.transform = 'translateX(-50%) translateY(0)';
        });
    }

    // Function to show the fourth page
    function showFourthPage() {
        // Create fourth page overlay
        const fourthPage = document.createElement('div');
        fourthPage.id = 'fourth-page';
        fourthPage.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: black;
            color: white;
            font-family: 'Courier New', monospace;
            font-size: 16px;
            padding: 20px;
            z-index: 1002;
            overflow: auto;
        `;

        // Add initial CMD-like text
        fourthPage.innerHTML = `
            <div id="cmd-output">
                C:\\Users\\Love> Starting spam mode...<br><br>
            </div>
        `;

        // Add to body
        document.body.appendChild(fourthPage);

        const output = document.getElementById('cmd-output');
        let spamCount = 0;

        // Function to spam "iloveyou" 5 times
        function spamIloveyou() {
            if (spamCount < 40) {
                output.innerHTML += 'iloveyou<br>';
                spamCount++;
                // Auto-scroll to bottom
                fourthPage.scrollTop = fourthPage.scrollHeight;
                // Schedule next spam
                setTimeout(spamIloveyou, 200); // Spam every 200ms
            } else {
                // After spamming, show press any key message
                output.innerHTML += '<br>C:\\Users\\Love> Spam complete! Press any key to play a game...<br><br>';
                // Add click listener to go to game page
                fourthPage.addEventListener('click', () => {
                    showGamePage();
                });
            }
        }

        // The paragraph to type (example - will be updated with user's paragraph)
        const paragraph = "haiii babiiii! gusto ko lang sabihin sayo kung gaano ka kaimportante sa akin. From the first time na nagkita tayo, alam ko na may something special sa'yo. Ang smile mo ang nagpapaliwanag sa mundo ko, at ang tawa mo ang pinakamasarap na sound na narinig ko. Nandiyan ka sa akin sa thick and thin, at di ko maimagine ang buhay ko without you. Di ka lang friend ko, you're my confidant, my cheerleader, at favorite person ko na kausapin. Love ko kung paano tayo mag-usap ng hours tungkol sa nothing and everything, at kung paano mo ako ginagaan ng loob kapag down ako. You're kind, caring, at may biggest heart. Super grateful ako na nandiyan ka sa buhay ko, at sana alam mo na you make every day brighter just by being you. Thank you for being amazing, and here's to many more adventures together! 💕";

        let charIndex = 0;

        // Function to type the paragraph character by character
        function typeParagraph() {
            if (charIndex < paragraph.length) {
                output.innerHTML += paragraph.charAt(charIndex);
                charIndex++;
                // Auto-scroll to bottom
                fourthPage.scrollTop = fourthPage.scrollHeight;
                // Schedule next character
                setTimeout(typeParagraph, 50); // Adjust speed here (milliseconds per character)
            } else {
                // Add completion message
                output.innerHTML += '<br><br>C:\\Users\\Love> Message complete. Press any key to restart...';
                fourthPage.addEventListener('click', () => {
                    location.reload();
                });
            }
        }

        // Start spamming after a delay
        setTimeout(() => {
            spamIloveyou();
        }, 1000);
    }

    // Function to show continue button to paper page
    function showContinueToPaperButton() {
        // Create the continue button
        const continueBtn = document.createElement('button');
        continueBtn.id = 'continue-to-paper';
        continueBtn.textContent = 'Continue to Next Page 💕';
        continueBtn.style.cssText = `
            position: fixed;
            bottom: 50px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(45deg, #ff69b4, #ffb3d9);
            color: white;
            border: none;
            border-radius: 25px;
            padding: 15px 30px;
            font-size: 18px;
            font-weight: bold;
            cursor: pointer;
            box-shadow: 0 8px 16px rgba(255, 105, 180, 0.3);
            transition: all 0.3s ease;
            z-index: 1003;
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        `;

        // Add hover effects
        continueBtn.addEventListener('mouseenter', () => {
            continueBtn.style.transform = 'translateX(-50%) translateY(-2px) scale(1.05)';
            continueBtn.style.boxShadow = '0 8px 24px rgba(255, 105, 180, 0.5)';
        });

        continueBtn.addEventListener('mouseleave', () => {
            continueBtn.style.transform = 'translateX(-50%) translateY(0) scale(1)';
            continueBtn.style.boxShadow = '0 8px 16px rgba(255, 105, 180, 0.3)';
        });

        // Add click handler to show paper page
        continueBtn.addEventListener('click', () => {
            showPaperPage();
            continueBtn.remove();
        });

        // Add to body and animate in
        document.body.appendChild(continueBtn);
        requestAnimationFrame(() => {
            continueBtn.style.opacity = '1';
            continueBtn.style.transform = 'translateX(-50%) translateY(0)';
        });
    }

    // Function to show the paper page with typing animation
    function showPaperPage() {
        // Create paper page overlay
        const paperPage = document.createElement('div');
        paperPage.id = 'paper-page';
        paperPage.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #f5f5dc 0%, #e8e8d0 50%, #ddd 100%);
            z-index: 1004;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            overflow: hidden;
        `;

        // Add decorative background elements
        paperPage.innerHTML = `
            <!-- Decorative elements -->
            <div style="
                position: absolute;
                top: 10%;
                left: 10%;
                width: 50px;
                height: 50px;
                background: radial-gradient(circle, #ffb3d9 0%, #ff69b4 100%);
                border-radius: 50%;
                opacity: 0.3;
                animation: float 6s ease-in-out infinite;
            "></div>
            <div style="
                position: absolute;
                top: 20%;
                right: 15%;
                width: 30px;
                height: 30px;
                background: radial-gradient(circle, #ff69b4 0%, #ffb3d9 100%);
                border-radius: 50%;
                opacity: 0.4;
                animation: float 8s ease-in-out infinite reverse;
            "></div>
            <div style="
                position: absolute;
                bottom: 15%;
                left: 20%;
                width: 40px;
                height: 40px;
                background: radial-gradient(circle, #ffb3d9 0%, #ff69b4 100%);
                border-radius: 50%;
                opacity: 0.2;
                animation: float 7s ease-in-out infinite;
            "></div>
            <div style="
                position: absolute;
                bottom: 25%;
                right: 10%;
                width: 25px;
                height: 25px;
                background: radial-gradient(circle, #ff69b4 0%, #ffb3d9 100%);
                border-radius: 50%;
                opacity: 0.5;
                animation: float 9s ease-in-out infinite reverse;
            "></div>

            <!-- Heart decorations -->
            <div style="
                position: absolute;
                top: 15%;
                left: 5%;
                font-size: 24px;
                color: #ff69b4;
                opacity: 0.6;
                animation: pulse 4s ease-in-out infinite;
            ">💕</div>
            <div style="
                position: absolute;
                top: 30%;
                right: 5%;
                font-size: 20px;
                color: #ffb3d9;
                opacity: 0.4;
                animation: pulse 5s ease-in-out infinite reverse;
            ">💖</div>
            <div style="
                position: absolute;
                bottom: 20%;
                left: 8%;
                font-size: 22px;
                color: #ff69b4;
                opacity: 0.5;
                animation: pulse 6s ease-in-out infinite;
            ">💗</div>
            <div style="
                position: absolute;
                bottom: 10%;
                right: 8%;
                font-size: 18px;
                color: #ffb3d9;
                opacity: 0.3;
                animation: pulse 7s ease-in-out infinite reverse;
            ">💓</div>

            <!-- Main paper -->
            <div id="old-paper" style="
                background: linear-gradient(145deg, #f4f4e6 0%, #e8e8d0 50%, #d4d4b8 100%);
                border: 3px solid #8b4513;
                border-radius: 15px;
                padding: 50px;
                max-width: 650px;
                width: 100%;
                min-height: 450px;
                box-shadow: 0 15px 40px rgba(0,0,0,0.4), inset 0 0 20px rgba(139, 69, 19, 0.1);
                position: relative;
                font-family: 'Times New Roman', serif;
                font-size: 20px;
                line-height: 1.8;
                color: #2f1b14;
                text-align: justify;
                transform: rotate(-1deg);
                transition: transform 0.3s ease;
            ">
                <!-- Paper texture overlay removed due to display issues -->

                <!-- Decorative corners -->
                <div style="
                    position: absolute;
                    top: -5px;
                    left: -5px;
                    width: 20px;
                    height: 20px;
                    border-top: 3px solid #654321;
                    border-left: 3px solid #654321;
                    border-radius: 10px 0 0 0;
                "></div>
                <div style="
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    width: 20px;
                    height: 20px;
                    border-top: 3px solid #654321;
                    border-right: 3px solid #654321;
                    border-radius: 0 10px 0 0;
                "></div>
                <div style="
                    position: absolute;
                    bottom: -5px;
                    left: -5px;
                    width: 20px;
                    height: 20px;
                    border-bottom: 3px solid #654321;
                    border-left: 3px solid #654321;
                    border-radius: 0 0 0 10px;
                "></div>
                <div style="
                    position: absolute;
                    bottom: -5px;
                    right: -5px;
                    width: 20px;
                    height: 20px;
                    border-bottom: 3px solid #654321;
                    border-right: 3px solid #654321;
                    border-radius: 0 0 10px 0;
                "></div>

                <div style="
                    position: relative;
                    z-index: 1;
                    padding: 30px;
                    border: 2px solid rgba(139, 69, 19, 0.2);
                    border-radius: 8px;
                    background: rgba(255, 255, 255, 0.15);
                    backdrop-filter: blur(1px);
                ">
                    <!-- Title -->
                    <div style="
                        text-align: center;
                        font-size: 28px;
                        font-weight: bold;
                        color: #8b4513;
                        margin-bottom: 30px;
                        text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
                        font-family: 'Georgia', serif;
                    ">
                        💕 for you kulet 💕
                    </div>

                    <div id="paper-text" style="
                        white-space: pre-wrap;
                        font-style: italic;
                        padding: 0 20px;
                        position: relative;
                    "></div>

                    <!-- Decorative divider -->
                    <div style="
                        margin: 30px 0;
                        height: 2px;
                        background: linear-gradient(90deg, transparent 0%, #8b4513 20%, #8b4513 80%, transparent 100%);
                        opacity: 0.3;
                    "></div>
                </div>

                <!-- Paper edges for old look -->
                <div style="
                    position: absolute;
                    top: -3px;
                    left: -3px;
                    right: -3px;
                    bottom: -3px;
                    border: 2px solid #654321;
                    border-radius: 17px;
                    pointer-events: none;
                    opacity: 0.7;
                "></div>
            </div>
        `;

        // Add CSS animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-20px) rotate(180deg); }
            }
            @keyframes pulse {
                0%, 100% { transform: scale(1); opacity: 0.3; }
                50% { transform: scale(1.2); opacity: 0.7; }
            }
        `;
        document.head.appendChild(style);

        // Add hover effect to paper
        const paper = paperPage.querySelector('#old-paper');
        paper.addEventListener('mouseenter', () => {
            paper.style.transform = 'rotate(0deg) scale(1.02)';
        });
        paper.addEventListener('mouseleave', () => {
            paper.style.transform = 'rotate(-1deg) scale(1)';
        });

        // Add to body
        document.body.appendChild(paperPage);

        // The paragraph to type
        const paragraph = "haiii babiiii! gusto ko lang sabihin sayo kung gaano ka kaimportante sa akin. From the first time na nagkita tayo, alam ko na may something special sa'yo. Ang smile mo ang nagpapaliwanag sa mundo ko, at ang tawa mo ang pinakamasarap na sound na narinig ko. Nandiyan ka sa akin sa thick and thin, at di ko maimagine ang buhay ko without you. Di ka lang friend ko, you're my confidant, my cheerleader, at favorite person ko na kausapin. Love ko kung paano tayo mag-usap ng hours tungkol sa nothing and everything, at kung paano mo ako ginagaan ng loob kapag down ako. You're kind, caring, at may biggest heart. Super grateful ako na nandiyan ka sa buhay ko, at sana alam mo na you make every day brighter just by being you. Thank you for being amazing, and here's to many more adventures together! 💕 Every single day na nagigising ako, ikaw ang una kong iniisip. Yung tipong kahit busy ako sa school may space ka pa rin sa utak ko. Di ko alam kung paano mo nagagawa yun, pero sobrang thankful ako. You make me feel so loved and appreciated, yung tipong kahit minsan di tayo nagkakausap ng matagal, okay pa rin ako kasi alam ko na nandiyan ka. Ang dami kong realizations dahil sa'yo - from how I handle my emotions to how I see the world. You taught me na it's okay to be vulnerable, na it's okay to ask for help, and na true love exists. Di ko na maimagine ang future ko without you sa picture. Sana forever na tayo, kasi ikaw na talaga ang the one for me. Mahal na mahal kita, more than words can express. 💕";

        // Start typing animation
        typeTextOnPaper('paper-text', paragraph);
    }

    // Function to type text on paper
    function typeTextOnPaper(elementId, text) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let index = 0;
        element.textContent = '';
        let typingSpeed = 50; // Initial typing speed in milliseconds
        let typeInterval;

        // Function to start or restart typing with current speed
        function startTyping() {
            typeInterval = setInterval(() => {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;

                    // Auto-scroll to keep the typing text visible
                    const paperPage = document.getElementById('paper-page');
                    if (paperPage) {
                        // Scroll to the bottom of the paper page to show the latest typed text
                        paperPage.scrollTop = paperPage.scrollHeight;
                    }
                } else {
                    clearInterval(typeInterval);
                    // Add completion message after typing
                    setTimeout(() => {
                        element.innerHTML += '<br><br><center><em>Iloveyouu miss cheska</em></center>';
                        // Add click to restart
                        document.getElementById('paper-page').addEventListener('click', () => {
                            location.reload();
                        });
                    }, 1000);
                }
            }, typingSpeed);
        }

        // Double tap detection
        let lastTap = 0;
        const paperPage = document.getElementById('paper-page');
        if (paperPage) {
            paperPage.addEventListener('touchstart', (e) => {
                const currentTime = new Date().getTime();
                const tapLength = currentTime - lastTap;
                if (tapLength < 500 && tapLength > 0) {
                    // Double tap detected
                    e.preventDefault();
                    // Speed up typing
                    if (typingSpeed > 10) { // Minimum speed to prevent too fast
                        typingSpeed = Math.max(10, typingSpeed - 10);
                        clearInterval(typeInterval);
                        startTyping();
                    }
                }
                lastTap = currentTime;
            });
        }

        // Start typing
        startTyping();
    }

    // Function to show the game page
    function showGamePage() {
        // Create game page overlay
        const gamePage = document.createElement('div');
        gamePage.id = 'game-page';
        gamePage.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #ffe4e1 0%, #ffb6c1 25%, #dda0dd 50%, #ba55d3 75%, #9370db 100%);
            z-index: 1003;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px;
            font-family: 'Poppins', Arial, sans-serif;
        `;

        gamePage.innerHTML = `
            <h1 style="
                color: white;
                text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                margin-bottom: 20px;
                font-size: 36px;
            ">try to remember it:P</h1>
            <p style="
                color: white;
                text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
                margin-bottom: 30px;
                font-size: 18px;
                text-align: center;
            ">match mopo lahat para sa next page:P </p>

            <div id="game-board" style="
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 15px;
                max-width: 400px;
                width: 100%;
            "></div>

            <div id="game-status" style="
                margin-top: 30px;
                color: white;
                text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
                font-size: 20px;
                text-align: center;
            ">Matches found: 0/6</div>
        `;

        // Add to body
        document.body.appendChild(gamePage);

        // Game variables
        const board = document.getElementById('game-board');
        const status = document.getElementById('game-status');
        const emojis = ['💕', '💖', '💗', '💓', '💘', '💝'];
        const cards = [...emojis, ...emojis]; // Duplicate for pairs
        let flippedCards = [];
        let matchedPairs = 0;
        let canFlip = true;

        // Shuffle cards
        function shuffle(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        const shuffledCards = shuffle(cards);

        // Create cards
        shuffledCards.forEach((emoji, index) => {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.dataset.emoji = emoji;
            card.dataset.index = index;
            card.style.cssText = `
                width: 80px;
                height: 80px;
                background: linear-gradient(45deg, #ff69b4, #ffb3d9);
                border-radius: 15px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 32px;
                cursor: pointer;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                transition: all 0.3s ease;
                transform: rotateY(0deg);
            `;

            card.addEventListener('click', () => flipCard(card));
            board.appendChild(card);
        });

        function flipCard(card) {
            if (!canFlip || card.classList.contains('flipped') || card.classList.contains('matched')) return;

            card.classList.add('flipped');
            card.textContent = card.dataset.emoji;
            card.style.background = 'linear-gradient(45deg, #ffb3d9, #ff69b4)';
            flippedCards.push(card);

            if (flippedCards.length === 2) {
                canFlip = false;
                setTimeout(checkMatch, 1000);
            }
        }

        function checkMatch() {
            const [card1, card2] = flippedCards;

            if (card1.dataset.emoji === card2.dataset.emoji) {
                // Match found
                card1.classList.add('matched');
                card2.classList.add('matched');
                card1.style.background = 'linear-gradient(45deg, #32cd32, #90ee90)';
                card2.style.background = 'linear-gradient(45deg, #32cd32, #90ee90)';
                matchedPairs++;
                status.textContent = `Matches found: ${matchedPairs}/6`;

                // Create heart particles for match
                createHeartParticles(card1.offsetLeft + card1.offsetWidth / 2, card1.offsetTop + card1.offsetHeight / 2);
                createHeartParticles(card2.offsetLeft + card2.offsetWidth / 2, card2.offsetTop + card2.offsetHeight / 2);

                if (matchedPairs === 6) {
                    // Game completed
                    setTimeout(() => {
                        status.textContent = 'wow nanalo sya heueuheh';
                        status.style.fontSize = '24px';
                        status.style.animation = 'pulse 1s ease-in-out infinite';

                        setTimeout(() => {
                            showPaperPage();
                        }, 2000);
                    }, 500);
                }
            } else {
                // No match
                setTimeout(() => {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    card1.textContent = '';
                    card2.textContent = '';
                    card1.style.background = 'linear-gradient(45deg, #ff69b4, #ffb3d9)';
                    card2.style.background = 'linear-gradient(45deg, #ff69b4, #ffb3d9)';
                }, 500);
            }

            flippedCards = [];
            canFlip = true;
        }
    }

    // Add click listener for iloveyou particles on all pages
    document.addEventListener('click', createIloveyouParticles);
};
