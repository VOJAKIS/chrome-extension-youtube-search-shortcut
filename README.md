# YouTube Search Focus Shortcut Google Chrome Extension

In my case − Google Chrome natively does not support the slash key `/` for focusing the search bar on YouTube.
This extension fixes that problem.

Easily focus the search bar on YouTube by using the shortcut `Shift + /`.

<br>

## Chrome Extension Webpage

You can view the extension [here](https://chromewebstore.google.com/detail/fnamcdeilnkchhcchpdfbannodjbefdg?utm_source=item-share-cb), or click on the image below.

[![chrome extension webpage](images/icon/icon-128.png)](https://chromewebstore.google.com/detail/fnamcdeilnkchhcchpdfbannodjbefdg?utm_source=item-share-cb)

<br>

## What I used

### Already created extension

I have already created an extension − [iDubbbz - Hey, that's pretty good](https://github.com/VOJAKIS/chrome-extension-idubbbz) − so I downloaded it and put it in newly created repository (this one).
Of course, I had to tweak it, because this extension is not the same.

### Creating icons and screenshots

For creating an icon and editing screenshots I used [Photopea](https://www.photopea.com/), an online Photoshop application for editing images, just like Photoshop.

### Generating code

I used Gemini Pro 3.1 with Extended thinking capabilities.
It generated an usable extension, but I had to tweak it to my needs.

### Image resizing script

I had to write some scripts (because I am lazy to do 3 minute task of resizing an image to 3 dimensions; but in the long run it is worth it).

- https://unix.stackexchange.com/questions/610063/writing-a-bash-script-to-resize-images-move-them-to-another-folder-and-rename-t
- https://opensource.com/article/18/5/you-dont-know-bash-intro-bash-arrays

I also had to setup a WSL with Ubuntu, because I run Windows and the convert command is PATHed to some file converter.

- https://learn.microsoft.com/en-us/windows/wsl/setup/environment

### Publishing in the Chrome Web Store

I just followed the documentation.

- https://developer.chrome.com/docs/webstore/publish
