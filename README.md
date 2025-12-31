# Google Document Back-up Utility

Automatically back up Google Docs, Sheets, and Slides on a specified interval using cron or Windows Task Scheduler.

## Setup

> [!WARNING]
> Your documents must be publicly visible for this tool to work (they can be view-only).

This tool requires [Node.js](https://nodejs.org) (any reasonably recent version should be fine).

First, place the repository contents (either cloned or unzipped) somewhere it won't move (I recommend creating a folder inside `$HOME/.config`).

Rename the `config.example.json` file to `config.json`. You can now set it up following the below schema:

```json
{
	// Document ID (this is the long ugly part of the URL)
	"id": "a1b2c3d4e5f6g7h8i9_a1b2c3d4e5f6g7h8-i9",
	// Can be one of: document, spreadsheets, presentation
	"type": "document",
	// Where the document should be backed up to
	"path": "/my/path/here",
	// The name of the document
	"name": "my-document-name",
	// How to export the document (docx, xlsx, pptx, pdf, etc)
	"format": "docx"
},
```

The document name will automatically have the date of the back up appended to it. This means that if you decide to back up your documents more than once a day, only the latest version for that day will be saved.

### \*nix Scheduling

To add the script to your crontab, run this command in any shell:

```sh
crontab -e
```

Paste `0 0 1 * * /usr/local/bin/node /path/to/gdoc-backup-utility/index.js > /dev/null` in the file and save its contents.

### Windows Scheduling

Create a new task in the Task Scheduler that runs at your desired interval. Set the action to run `wscript.exe` with the argument being the full path to the `runScript.vbs` file.

## Configuration

### \*nix

By default, your documents will be saved on the first of every month. If you want to adjust this interval, change the schedule expression at the start of the line to whatever interval you want (you can access the schedule by running `crontab -e` again). [This website](https://crontab.guru/) is a handy tool for generating cron intervals.

### Windows

Set the Trigger to your time interval and repeat the task for a duration of "Indefinitely".
