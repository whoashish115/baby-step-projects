import React, { createRef, useEffect, useState } from 'react'
import figlet from 'figlet';
import { useTheme } from 'next-themes';
import { themes, welcome, fonts } from '@/data/global';
import Terminal from 'react-console-emulator';

function getTripleInt(int) {
    var index = ""
    if (String(int).length == 1) index = `00${int}`
    else if (String(int).length == 2) index = `0${int}`
    else index = String(int)
    return index
}

const Home = () => {
    const terminal = createRef()
    const { setTheme } = useTheme();
    const [prompt, setPrompt] = useState('visitor@terminal:~$ ')
    const [home, sethome] = useState('terminal')

    const [dir, setdir] = useState({ 'terminal': [] })

    useEffect(() => {
        var input = document.querySelector('.terminal-input');
        if (input) {
            input.addEventListener('input', resizeInput);
            resizeInput.call(input);
            function resizeInput() { this.style.width = (this.value.length + 1) + "ch"; this.style.caretColor = "transparent" }
        }
    }, []);
    useEffect(() => {
        const keyUpHandler = () => {
            var input = document.querySelector('.terminal-input');
            function resizeInput() { this.style.width = (this.value.length + 1) + "ch"; this.style.caretColor = "transparent" }
            input.addEventListener('input', resizeInput);
            resizeInput.call(input);

            const getCaretPosition = e => e && e.selectionEnd;
            var caretPosition = getCaretPosition(input);
            var translate = caretPosition - input.value.length
            document.documentElement.style.setProperty('--input-translate', `${translate}ch`)

        };

        const clickHandler = () => document.querySelector('.terminal-input').focus()
        document.addEventListener('keyup', keyUpHandler);
        document.addEventListener('click', clickHandler);
        return () => {
            document.removeEventListener('keyup', keyUpHandler);
            document.removeEventListener('click', clickHandler);
        };
    }, []);

    const append = (string, isPre = false) => {
        terminal.current.pushToStdout(<div style={{ whiteSpace: isPre && "pre", lineHeight: "18px" }}>{string}</div>);
        setTimeout(() => {
            document.getElementsByClassName("terminal-input")[0].scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" })
        }, 500);
    }
    const commands = {
        echo: {
            description: 'prints the given text to the console',
            usage: 'echo <text>',
            fn: (...args) => args.join(" ")
        },
        themes: {
            description: 'get a list of available themes',
            usage: ' <text>',
            fn: () => append(`given below themes are available\n----\n${themes.map((th, i) => ` [${i}] ${th} `).join("             ")}\n----\nUse 'set-theme <theme-name/theme-index>' command to set theme \n`)
        },
        'set-theme': {
            description: 'set current theme',
            usage: ' set-theme <theme-index>',
            fn: (...args) => {
                if (args.length < 1) return append(`please use the command as follows --> set-theme <theme-name/theme-index>\n`)
                const lastTerm = args.at(-1)
                if (/^\d+$/.test(lastTerm)) { setTheme(themes[lastTerm]) }
                else if (themes.includes(lastTerm)) { setTheme(lastTerm) }
                else[setTheme("default")]
                return "theme changed successfully"
            }
        },
        about: {
            description: 'about me',
            usage: 'about',
            fn: () => {
                append("About me.\n---\nI'm a passionate web developer who helped in the making of many successful businesses. I help peoples in building their dreams by creating suitable and scalable architecture of their apps and user interfaces for their business.\n---\n")
            }
        },
        technologies: {
            description: 'technologies which I learned in last 4yrs',
            usage: 'technologies',
            fn: () => {
                append(`
                    These are the technologies I know.\n---\n
                    HTML5                  - 85%
                    CSS3                   - 80%
                    JavaScript             - 60%
                    Python                 - 60%
                    Material UI            - 75%
                    Tailwind CSS           - 75%
                    Next JS                - 40%
                    MERN Stack             - 70%
                    JAM Stack              - 35%
                    Mongo DB               - 40%
                    React Native           - 30%
                    Dummy Data             - XX%
                `)
            }
        },
        skills: {
            description: 'skills I have',
            usage: 'skills',
            fn: () => {
                append(`
                    these are the skills I have.\n---\n
                    programming      - 50%
                    study            - 10%
                    overthinking     - 80%
                    procastination   - 100%
                    extrovertness    - 0%
                    making-girlfriend - 0%\n---\n
                `)
            }
        },
        projects: {
            description: 'projects I have worked on.',
            usage: 'projects',
            fn: () => {
                append(`
                    cool projects I have worked on.\n---\n
                    'terminal-portfolio'                    | 'Terminal Portfolio'       | 'Next JS', 'Tailwind CSS'
                    'object-detection'                         | 'Object Detection'            | 'Python'
                `)
            }
        },
        gui: {
            description: 'projects I have worked on.',
            usage: 'projects',
            fn: () => {
                window.open("https://google.com", "_blank")
                return "opening web portfolio..."
            }
        },
        editor: {
            description: 'details about my current editor',
            usage: 'editor',
            fn: () => {
                append(`
                    Editor : 1.Visual Studio Code          -->  For MERN And JAM stack projects\n
                             2.PyCharm                     -->  For Python projects\n
                    Theme  : Material Theme Ocean Highlight Contrast\n
                `)
            }
        },
        repo: {
            description: "opens this website's github repository.",
            usage: 'repo',
            fn: () => {
                window.open("https://github.com/repo_link", '_blank')
                return "opening repository..."
            }
        },
        clear: {
            description: 'clears the terminal',
            usage: 'clear',
            fn: () => {
                terminal.current.clearStdout()
            }
        },
        cls: {
            description: 'clears the terminal',
            usage: 'cls',
            fn: () => {
                terminal.current.clearStdout()
            }
        },
        'figlet-fonts': {
            description: 'diplay the list of available fonts for figlet',
            usage: 'figlet-fonts',
            fn: () => {
                for (let i = 0; i < fonts.length; i += 5) {
                    const fontChunk = fonts.slice(i, i + 5);
                    var newString = ""
                    fontChunk.forEach((f, fi) => newString += ` [${getTripleInt(i + fi)}] ${f}${" ".repeat(20 - f.length)} `)
                    append(newString, true)
                }
            }
        },
        figlet: {
            description: 'print text in ascii art',
            usage: 'figlet <text> <font-name/font-index>',
            fn: async (...args) => {
                if (args.length == 0) append('please use the command as per given format --> figlet <text> <font-name/font-index>\nType command figlet font to get a list of figlet font to can be used ')
                var text = args[0] ? args[0] : "";
                var font = "Standard";
                var width = 160
                var verticalLayout = "default"
                var horizontalLayout = "default"
                var whitespaceBreak = true
                var kerning = true

                if (args.length > 1) {
                    const lastTerm = args.at(-1)
                    if (fonts.includes(lastTerm) || /^\d+$/.test(lastTerm)) {
                        font = /^\d+$/.test(lastTerm) ? fonts[parseInt(lastTerm)] : (fonts.includes(lastTerm) ? lastTerm : "Standard");
                        for (let i = 1; i < args.length - 1; i++) text += " " + args[i]
                    }
                    else for (let i = 1; i < args.length; i++)text += " " + args[i]
                }
                if (text) figlet.text(text, { horizontalLayout, verticalLayout, width, font, kerning, whitespaceBreak }, function (err, data) {
                    if (err) return
                    append(data.replaceAll(" ", ' '), true)
                })
            }
        },
        cd: {
            description: 'change directory',
            usage: 'cd <directory>',
            fn: (...args) => {
                if (args[0] === '..' || args[0] === '../') {
                    if (prompt === 'visitor@terminal:~$ ') {
                        return 'cannot go up'
                    } else {
                        setPrompt(prompt.substring(0, prompt.lastIndexOf('/')) + ":~$ ")
                        sethome(prompt.substring(prompt.lastIndexOf('/', prompt.lastIndexOf('/') - 1) + 1, prompt.lastIndexOf('/')))
                        return 'changed directory'
                    }
                } else {
                    if (dir[home].includes(args[0])) {
                        setPrompt(`${prompt.slice(0, -4) + "/" + args.join('/') + ":~$ "}`)
                        sethome(args.join('/'))
                        return 'changed directory'
                    } else {
                        return 'cannot find directory'
                    }
                }

            }
        },
        ls: {
            description: 'list all files in the current directory',
            usage: 'ls',
            fn: () => {
                if (dir[home].length === 0) {
                    return 'nothing here :(\nUse mkdir to create a dir inside this one.'
                } else {
                    return dir[home].join('\n')
                }
            }

        },
        mkdir: {
            description: 'create a new directory',
            usage: 'mkdir <directory>',
            fn: (...args) => {
                if (args.length === 1) {
                    setdir({
                        ...dir,
                        [home]: [...dir[home], args[0]],
                        [args[0]]: []
                    })
                    return `directory created ${args[0]}.`
                } else {
                    return 'invalid arguments'
                }
            }
        },
        welcome: {
            description: 'welcome message',
            usage: 'welcome',
            fn: () => { append(welcome); return }
        },
        help: {
            description: 'list all available commands',
            usage: 'help',
            fn: () => {
                append(`
                basic commands are given below :
                ---
                |'welcome'          |       'shows the welcome message'                 |
                |'about'            |       'a bit about me'                            |
                |'socials'          |       'check out my social accounts'              |
                |'clear'            |       'clears the console'                        |
                |'help'             |       'get list of all available commands'        |
                |'cd'               |       'change directory'                          |
                |'echo'             |       'print out anything'                        |
                |'pwd'              |       'print current working directory'           |
                |'themes'           |       'get list of available themes'              |
                |'set-theme'        |       'set your current theme'                    |
                |'email'            |       'send an email to me'                       |
                |'gui'              |       'go to gui portfolio'                       |
                |'mkdir'            |       'create a new directory'                    |
                |'repo'             |       'open github repository of this project'    |
                |'ls'               |       'list files in the current directory'       |
                |'figlet'           |       'print any text in ascii art'               |
                |'figlet-fonts'     |       'get list of all fonts available for figlet'|
                ---
                `)
                return "\n"
            }
        },
    }

    return (
        <Terminal
            ref={terminal}
            commands={commands}
            promptLabel={prompt}
            style={{
                backgroundColor: null,
                minHeight: "100vh",
                height: '100%',
                maxHeight: "100vh",
                overflow: 'auto',
                width: '100%',
                padding: "10px 0px",
                fontFamily: "Hack"
            }}
            contentStyle={{ color: 'var(--th-primary)', fontWeight: 'normal', paddingLeft: null, fontFamily: "Hack", fontWeight: 800 }}
            promptLabelStyle={{ color: 'var(--th-primary)', fontWeight: 'normal', paddingTop: null, fontFamily: "Hack", fontWeight: 800 }}
            inputTextStyle={{ color: 'var(--th-secondary)', fontWeight: 'normal', paddingTop: null, fontFamily: "Hack", fontWeight: 800 }}
            inputStyle={{ flexGrow: '0 !important', minWidth: "1ch !important", width: 'auto !important', caretColor: "transparent !important", fontWeight: 800, fontFamily: "Hack" }}
            messageStyle={{ color: 'var(--th-secondary)', fontWeight: 'normal', paddingLeft: null, fontFamily: "Hack", fontWeight: 800 }}
            inputClassName="terminal-input"
            noDefaults
            autoFocus
        />
    )
}

export default Home