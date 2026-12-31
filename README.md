# Personal site

Source for https://mpromisel002.github.io. Every change to the `main` branch goes live within a few minutes.

You can edit any file on github.com: open it, click the pencil, make the change and commit.

## Add a project

Open `projects.js`, copy one of the blocks, and change the text and links. To show a project large with a picture, upload the picture to `images/` and put its path in the `image` field. Pictures look best at 1440 by 900 pixels.

## Update the resume

1. Upload the new PDF as `resume.pdf`, replacing the old one.
2. Update the Resume section in `index.html` to match.

This repository is public, so leave out anything you don't want online, such as a phone number.

## Use promisel.us

Do these in order. Adding the domain to GitHub before the DNS records work will break the site, including the TQQQ dashboard link.

1. Register promisel.us with any domain registrar.
2. In the registrar's DNS settings, delete any parking records and add:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | mpromisel002.github.io |

3. In this repository, go to Settings, then Pages. Enter `promisel.us` under Custom domain and save.
4. When the DNS check passes, tick Enforce HTTPS. This can take up to a day.
