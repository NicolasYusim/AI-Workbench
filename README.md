# ![AI Workbench](assets/ai-workbench.png)

AI Workbench is a collection of desktop tools for working with language models. The first app, [YourPrompts][app], keeps your prompts on your computer. You can edit a template offline and use the same wording in ChatGPT or with a local model.

[Download YourPrompts](#download-yourprompts)

## Reusing a prompt

Say you often ask for help reviewing code, but the language changes from one project to the next. Here’s a short version of the template in the screenshot.

> Review this {{code}} snippet. Show the fix in {{code}}.

YourPrompts gives you one field for `code`. Enter `Python` and both places in the prompt update. Click `Copy Final Text`, then paste the result into your chat along with the snippet.

![YourPrompts showing the Bug buster template with Python entered once and highlighted twice in the preview.](assets/yourprompts.webp)

You can organise templates into folders and search by name. Tags are handy when a prompt belongs to more than one project. Mark a template as a favourite if you use it most days.

## Download YourPrompts

- [macOS (.dmg.zip)][mac]
- [Windows (.exe.zip)][win]
- Linux comes in two parts. Download [part 1][linux1] and [part 2][linux2] to the same folder, then open `YourPrompts.7z.001` with 7-Zip to extract the app.

The interface is available in English, French and Russian. You can use the library without an account. [Report a problem with YourPrompts][bugs].

Have an idea for another Workbench app? [Describe the task you’d use it for][ideas].

[app]: https://github.com/NicolasYusim/YourPrompts
[mac]: https://raw.githubusercontent.com/NicolasYusim/YourPrompts/refs/heads/main/macOS/YourPrompts.dmg.zip
[win]: https://raw.githubusercontent.com/NicolasYusim/YourPrompts/refs/heads/main/Windows/YourPrompts.exe.zip
[linux1]: https://raw.githubusercontent.com/NicolasYusim/YourPrompts/refs/heads/main/Linux/YourPrompts.7z.001
[linux2]: https://raw.githubusercontent.com/NicolasYusim/YourPrompts/refs/heads/main/Linux/YourPrompts.7z.002
[bugs]: https://github.com/NicolasYusim/YourPrompts/issues
[ideas]: https://github.com/NicolasYusim/AI-Workbench/issues
