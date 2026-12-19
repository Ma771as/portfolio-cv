const cliInput = document.getElementById('cli-input');
const historyContainer = document. querySelector('.history');

const PROMPT_HTML = `<span class="prompt"><span class="user">visitor</span><span class="at">@</span><span class="host">matias</span><span class="symbol">:~$</span></span>`;


const VALID_THEMES = ['native', 'blue-matrix', 'ubuntu', 'dark'];

const cmdHistory = [];
let historyIndex = -1;
let tempInput = '';



// WELCOME SECTION
function getCurrentTheme() {
    const activeClass = document.body.className; 
    const themeName = activeClass.replace('theme-', '');
    return VALID_THEMES.includes(themeName) ? themeName : 'native';
}

function initTerminal() {
    const bannerDiv = document.createElement('div');
    bannerDiv.classList.add('history-item');
    bannerDiv.innerHTML = `<div id="initial-banner" class="command-output">${THEME_BANNERS[getCurrentTheme()]}</div>`;
    historyContainer.appendChild(bannerDiv);
}

initTerminal();

document.addEventListener('click', () => {
    cliInput.focus();
});

cliInput.addEventListener('keydown', function(event) {
    // ArrowUp function
    if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (cmdHistory.length === 0) return;

        // Save typed input before navigating away from the current line
        if (historyIndex === -1 || historyIndex === cmdHistory.length) {
            tempInput = cliInput.value;
            historyIndex = cmdHistory.length;
        }

        if (historyIndex > 0) {
            historyIndex--;
            cliInput.value = cmdHistory[historyIndex];
        }
        return;
    }

    // ArrowDown
    if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (cmdHistory.length === 0 || historyIndex === -1) return;

        if (historyIndex < cmdHistory.length - 1) {
            historyIndex++;
            cliInput.value = cmdHistory[historyIndex];
        } else {
            // Restore unsaved typed text when reaching the bottom
            historyIndex = cmdHistory.length;
            cliInput.value = tempInput;
        }
        return;
    }

    // Enter Key
    if (event.key === 'Enter') {
        const rawInput = cliInput.value;
        cliInput.value = '';

        const parts = rawInput.trim().split(/\s+/);
        if (parts.length === 0 || parts[0] === '') return;

        if (cmdHistory[cmdHistory.length - 1] !== rawInput) {
            cmdHistory.push(rawInput);
        }
       
        historyIndex = cmdHistory.length;
        tempInput = '';

        const mainCmd = parts[0].toLowerCase();
        const subCmd = parts[1] ? parts[1].toLowerCase() : null;
        const option = parts[2] ? parts[2].toLowerCase() : null;


        // CLEAR cmd
        if (mainCmd === 'clear') {
            historyContainer.innerHTML = '';
            return;
        }
        // GUI cmd: redirect
        if (mainCmd === 'gui') {
            window.location.href = '../GUI-CV/index.html';
            return;
        }

        const outputDiv = document.createElement('div');
        outputDiv.classList.add('history-item');

        // WELCOME cmd
        if (mainCmd === 'welcome') {
            const currentTheme = getCurrentTheme();
            outputDiv.innerHTML = `
                <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                <div class="command-output">${THEME_BANNERS[currentTheme]}</div>
            `;
            historyContainer.appendChild(outputDiv);
            window.scrollTo(0, document.body.scrollHeight);
            return;
        }

        // CONTACTS sub-cmd: contact use
        if ((mainCmd === 'contacts' || mainCmd === 'contact') && subCmd === 'use') {
            if (CONTACT_LINKS[option]) {
                window.open(CONTACT_LINKS[option], '_blank');
                outputDiv.innerHTML = `
                    <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                    <div class="command-output">Opening contact option ${option}...</div>
                `;
            } else {
                outputDiv.innerHTML =`
                    <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                    <div class="command-output error">Invalid contact option: ${option}. Choose a number from 1 to ${Object.keys(CONTACT_LINKS).length}.</div>
                `;
            }
            historyContainer.appendChild(outputDiv);
            window.scrollTo(0, document.body.scrollHeight);
            return;
        }

        // PROJECTS sub-cmd: project go / projects go
        if ((mainCmd === 'projects' || mainCmd === 'project') && subCmd === 'go') {
            if (PROJECT_LINKS[option]) {
                window.open(PROJECT_LINKS[option], '_blank');
                outputDiv.innerHTML = `
                    <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                    <div class="command-output">Opening project repository ${option}...</div>
                `;
            } else {
                outputDiv.innerHTML = `
                    <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                    <div class="command-output error">Invalid project option: ${option}. Choose a number from 1 to ${Object.keys(PROJECT_LINKS).length}.</div>
                `;
            }
            historyContainer.appendChild(outputDiv);
            window.scrollTo(0, document.body.scrollHeight);
            return;
        }

         // THEMES sub-cmd: themes set
        if ((mainCmd === 'theme' || mainCmd === 'themes') && subCmd === 'set') {
            if (VALID_THEMES.includes(option)) {
                document.body.className = `theme-${option}`;

                const initialBanner = document.getElementById('initial-banner');
                if (initialBanner) {
                    initialBanner.innerHTML = THEME_BANNERS[option];
                }
                
                outputDiv.innerHTML = `
                    <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                    <div class="command-output">Theme updated to: <strong>${option}</strong></div>
                `;
            } else {
                outputDiv.innerHTML = `
                    <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                    <div class="command-output error">Unknown theme: ${option}. Available options: ${VALID_THEMES.join(', ')}</div>
                `;
            }
            historyContainer.appendChild(outputDiv);
            window.scrollTo(0, document.body.scrollHeight);
            return;
        }

        // COMMAND cmd
        if (COMMANDS[mainCmd]) {
            outputDiv.innerHTML = `
                <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                <div class="command-output">${COMMANDS[mainCmd]}</div>
            `;
        } else {
            outputDiv.innerHTML = `
                <div class="command-echo">${PROMPT_HTML} ${rawInput}</div>
                <div class="command-output error">Command not found: ${mainCmd}. Type 'help' for available commands.</div>
            `;
        }

        historyContainer.appendChild(outputDiv);
        window.scrollTo(0, document.body.scrollHeight);   

    }
   
});

