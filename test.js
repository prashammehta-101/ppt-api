const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function start() {

  // =========================
  // CREATE TEMP FOLDER
  // =========================

  const downloadPath =
    path.resolve('./temp');

  if (!fs.existsSync(downloadPath)) {

    fs.mkdirSync(downloadPath);

    console.log(
      'Temp folder created'
    );
  }

  // =========================
  // LAUNCH BROWSER
  // =========================

  const browser =
    await puppeteer.launch({

      headless: false,

      defaultViewport: null,

      args: [
        '--start-maximized',
      ],
    });

  // =========================
  // NEW PAGE
  // =========================

  const page =
    await browser.newPage();

  // =========================
  // ENABLE DOWNLOADS
  // =========================

  const client =
    await page.target()
      .createCDPSession();

  await client.send(
    'Page.setDownloadBehavior',
    {
      behavior: 'allow',
      downloadPath,
    }
  );

  console.log(
    'Download path set:',
    downloadPath
  );

  // =========================
  // OPEN WEBSITE
  // =========================

  await page.goto(
    'https://open.maic.chat',
    {
      waitUntil: 'networkidle2',
    }
  );

  console.log(
    'Website opened'
  );

  // =========================
  // WAIT FOR UI
  // =========================

  await new Promise(resolve =>
    setTimeout(resolve, 8000)
  );

  // =========================
  // FIND TEXTAREA
  // =========================

  await page.waitForSelector(
    'textarea',
    {
      timeout: 60000,
    }
  );

  console.log(
    'Textarea found'
  );

  const textarea =
    await page.$('textarea');

  await textarea.focus();

  console.log(
    'Textarea focused'
  );

  // =========================
  // CLEAR OLD TEXT
  // =========================

  await page.keyboard.down('Control');

  await page.keyboard.press('A');

  await page.keyboard.up('Control');

  await page.keyboard.press(
    'Backspace'
  );

  // =========================
  // TYPE TOPIC
  // =========================

  await page.keyboard.type(
    'Create a powerpoint on Artificial Intelligence',
    {
      delay: 100,
    }
  );

  console.log(
    'Topic typed'
  );

  // =========================
  // PRESS ENTER
  // =========================

  await new Promise(resolve =>
    setTimeout(resolve, 2000)
  );

  await page.keyboard.press(
    'Enter'
  );

  console.log(
    'Enter pressed'
  );

  // =========================
  // WAIT FOR CLASSROOM BUTTON
  // =========================

  await new Promise(resolve =>
    setTimeout(resolve, 5000)
  );

  console.log(
    'Searching for Enter Classroom button'
  );

  const buttons =
    await page.$$('button');

  let classroomFound =
    false;

  for (const button of buttons) {

    const text =
      await page.evaluate(
        el => el.innerText,
        button
      );

    console.log(
      'Button text:',
      text
    );

    if (
      text &&
      text.includes(
        'Enter Classroom'
      )
    ) {

      await button.evaluate(
        el => el.click()
      );

      console.log(
        'Enter Classroom clicked'
      );

      classroomFound = true;

      break;
    }
  }

  if (!classroomFound) {

    console.log(
      'Enter Classroom button not found'
    );

    return;
  }

  // =========================
  // WAIT FOR PPT GENERATION
  // =========================

  console.log(
    'Waiting for PPT generation...'
  );

  let exportFound =
    false;

  while (!exportFound) {

    await new Promise(resolve =>
      setTimeout(resolve, 5000)
    );

    console.log(
      'Checking for Export button...'
    );

    // REAL export selector
    const exportButton =
      await page.$(
        'body > div.h-screen.flex.flex-col.overflow-hidden > div > div > div > div.flex-1.flex.flex-col.overflow-hidden.min-w-0.relative > header > div.flex.items-center.gap-4 > div.relative > button'
            );

    if (exportButton) {

      console.log(
        'Export button ready!'
      );

      // Scroll to button
      await exportButton.evaluate(
        el => {
          el.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }
      );

      await new Promise(resolve =>
        setTimeout(resolve, 1000)
      );

      // Click button
      await exportButton.evaluate(
        el => el.click()
      );

      console.log(
        'Export clicked'
      );

      exportFound = true;

    } else {

      console.log(
        'Still generating...'
      );
    }
  }

  // =========================
  // WAIT FOR EXPORT MENU
  // =========================

  await new Promise(resolve =>
    setTimeout(resolve, 4000)
  );

  // =========================
  // CLICK PPTX OPTION
  // =========================

  console.log(
    'Searching PPTX option...'
  );

  let pptClicked =
    false;

  while (!pptClicked) {

    await new Promise(resolve =>
      setTimeout(resolve, 2000)
    );

    const elements =
      await page.$$(
        'button, div, span, li'
      );

    for (const el of elements) {

      const text =
        await page.evaluate(
          element =>
            element.innerText,
          el
        );

      console.log(
        'Element text:',
        text
      );

      if (
        text &&
        text.includes(
          'PPTX + interactive pages'
        )
      ) {

        console.log(
          'PPTX option found!'
        );

        // Scroll to element
        await el.evaluate(
          element => {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'center',
            });
          }
        );

        await new Promise(resolve =>
          setTimeout(resolve, 1000)
        );

        // Click
        await el.evaluate(
          element => element.click()
        );

        console.log(
          'PPTX option clicked!'
        );

        pptClicked = true;

        break;
      }
    }

    if (!pptClicked) {

      console.log(
        'Waiting for PPTX option...'
      );
    }
  }

  // =========================
  // WAIT FOR DOWNLOAD START
  // =========================

  console.log(
    'Waiting for download...'
  );

  await page.waitForNetworkIdle({
    idleTime: 5000,
    timeout: 0,
  });

  // =========================
  // WAIT UNTIL PPTX EXISTS
  // =========================

  let downloaded =
    false;

  while (!downloaded) {

    await new Promise(resolve =>
      setTimeout(resolve, 2000)
    );

    const files =
      fs.readdirSync(
        downloadPath
      );

    console.log(
      'Current files:',
      files
    );

    const pptxFile =
      files.find(file =>
        file.endsWith('.pptx')
      );

    if (pptxFile) {

      downloaded = true;

      console.log(
        'Downloaded:',
        pptxFile
      );
    }
  }

  // =========================
  // FINAL FILE LIST
  // =========================

  const finalFiles =
    fs.readdirSync(
      downloadPath
    );

  console.log(
    'Downloaded files:',
    finalFiles
  );

  // =========================
  // CLOSE BROWSER
  // =========================

  await browser.close();

  console.log(
    'Browser closed'
  );
}

start();