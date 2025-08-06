// Get the required elements for the animations
const output = document.querySelector(".output");
const typingElement = document.querySelector(".typing");

// Initialize the primary variables
let index = 0;
let currentText = "";
let isDeleting = false;
let currentMenu = "main";

// Boot-up animation sequence
function bootAnimation() {
  const messages = [
    "Executing: sudo apt update",
    "Hit:1 http://repo.takionapi.tech primary InRelease",
    "Get:2 http://security.takionapi.tech primary-security InRelease [102 kB]",
    "Hit:3 http://archive.takionapi.tech primary-updates InRelease",
    "Hit:4 http://extras.takionapi.tech primary-extras InRelease",
    "Fetched 102 kB in 2s (51 kB/s)",
    "Reading package lists...",
    "Building dependency tree...",
    "Reading state information...",
    "All packages are up to date."
  ];

  let messageIndex = 0;
  function displayMessage() {
    if (messageIndex < messages.length) {
      output.innerHTML += messages[messageIndex] + "<br>";
      messageIndex++;
      setTimeout(displayMessage, 80); // 800ms delay between messages for a readable speed
    } else {
      displayLogo();
    }
  }

  function displayLogo() {
    output.innerHTML = ""; // Clear previous messages
    output.innerHTML = `Welcome to TakionAPI's landing page.
                <br>TakionAPI provides the best solutions for bypassing antibots.
                <br>Connect with us on <a href="https://takionapi.tech/discord">Discord</a>, check our <a href="https://takionapi.tech/github">GitHub</a>, or delve into our <a href="https://docs.takionapi.tech">documentation</a>.
                <br><br>`;
    initTerminal();
  }

  function initTerminal() {
    currentText = menus.main;
    typeDeleteAnimation();
  }

  displayMessage();
}

// Trigger the boot-up animation on page load
bootAnimation();

const menus = {
  main: `Select an option:<br><span onclick="handleMenuClick('1')">[1] Why Choose Takion API?</span><br><span onclick="handleMenuClick('2')">[2] Plans and Price</span><br><span onclick="handleMenuClick('3')">[3] Supported Antibots</span><br><span onclick="handleMenuClick('4')">[4] Queue-IT Module</span><br><span onclick="handleMenuClick('5')">[5] Start a Trial</span><br><span onclick="handleMenuClick('6')">[6] Contact Us</span>`,

  1: `Why Choose Takion API?<br><br>
    Choosing Takion API offers several distinct advantages:<br>
    - <strong>No Browser Automation</strong> We prioritize speed and efficiency over browser-based errors.<br>
    - <strong>Support Across Browsers</strong> Use any browser OS/version you prefer, ensuring flexibility in your operations.<br>
    - <strong>Free Trials</strong> Test our service firsthand before a full commitment.<br>
    - <strong>Swift Implementation</strong> With guides across multiple languages and a host of client libraries and example scripts.<br>
    - <strong>24/7 Uptime</strong> Our API service never sleeps, and we provide timely updates if antibots change.<br>
    - <strong>Trusted by Many</strong> We've proven our reliability and effectiveness over the months.<br>
    - <strong>Dedicated Server Options</strong> Tailored server plans based on your needs.<br>
    - <strong>All-Inclusive Plans</strong> Our plans cover all our Antibots and Captchas APIs without hidden fees.<br><br>
    For more details, <a href="https://docs.takionapi.tech">check our documentation</a>. Join our <a href="https://takionapi.tech/discord">Discord</a> for trials, subscriptions, or support. We also offer custom plans tailored to individual needs.<br><br><span onclick="handleMenuClick('B')">[B] Back</span>`,

  2: `Plans and Price<br><br>
    Our competitive pricing ensures you get access to all our Antibots and Captchas APIs without extra charges. We're also open to creating custom plans based on unique requirements, including dedicated scalable servers and tailored monthly requests.
    <br><br>
    <a href="https://takionapi.tech/discord">Start a trial</a> | <a href="https://takionapi.tech/buy">Buy a plan</a>
    <br><br><span onclick="handleMenuClick('B')">[B] Back</span>`,

  3: `Supported Antibots<br><br>
    We proudly bypass the following antibots:<br>
    - Incapsula<br>
    - GeeTest<br>
    - QueueIT OCR (BotDetect)<br>
    - Perimeter X mobile<br>
    ... and more are coming soon!<br><br><span onclick="handleMenuClick('B')">[B] Back</span>`,

  4: `Queue-IT Module<br><br>
    Introducing our comprehensive Python module for Queue-It queues, supporting all challenges including SoftBlock. This module, available via APIs and in source code, is accompanied by detailed documentation. It covers every aspect of Queue-It, providing clear instructions and support. We regularly update and improve the module based on feedback and changes.
    <br><br>
    <a href="https://docs.takionapi.tech/queueit">Read more</a> | <a href="https://takionapi.tech/discord">Purchase</a>
    <br><br><span onclick="handleMenuClick('B')">[B] Back</span>`,

  5: `Start a Trial<br><br>
    We offer free trials for all our APIs. Join our <a href="https://takionapi.tech/discord">Discord</a> community and open a ticket. We'll provide you with a trial key and guide you through the process.<br><br><span onclick="handleMenuClick('B')">[B] Back</span>`,

  6: `Contact Us<br><br>
    Need more information or have specific questions? Don't hesitate to reach out!<br>
    Join our <a href="https://takionapi.tech/discord">Discord</a> community and open a ticket. We're here to help you.<br><br><span onclick="handleMenuClick('B')">[B] Back</span>`
};

function handleMenuClick(menuKey) {
  if (menuKey in menus && currentMenu !== menuKey) {
    isDeleting = true;
    typeDeleteAnimation(() => {
      currentMenu = menuKey;
      currentText = menus[menuKey];
      index = 0;
      typeDeleteAnimation();
    });
  } else if ((menuKey === "B" || menuKey === "b") && currentMenu !== "main") {
    isDeleting = true;
    typeDeleteAnimation(() => {
      currentMenu = "main";
      currentText = menus.main;
      index = 0;
      typeDeleteAnimation();
    });
  }
}

function typeDeleteAnimation(callback) {
  let speed = 7; // default typing speed
  let deleteSpeed = 3; // default deletion speed

  if (
    currentMenu === "1" ||
    currentMenu === "2" ||
    currentMenu === "3" ||
    currentMenu === "4" ||
    currentMenu === "5"
  ) {
    speed = 1; // Faster typing for detailed menus
    deleteSpeed = 1; // Faster deletion for detailed menus
  }

  if (isDeleting && typingElement.innerHTML !== "") {
    if (currentText.charAt(index - 1) === ">") {
      const openTagIndex = currentText.lastIndexOf("<", index);
      const tagName = currentText.substring(
        openTagIndex + 1,
        currentText.indexOf(" ", openTagIndex)
      );
      const startTagIndex = currentText.lastIndexOf(`</${tagName}>`, index);
      index = startTagIndex;
    } else {
      index--;
    }
    currentText = currentText.slice(0, index);
    typingElement.innerHTML = currentText;

    setTimeout(() => typeDeleteAnimation(callback), deleteSpeed);
  } else if (isDeleting) {
    isDeleting = false;
    if (callback) callback();
  } else if (!isDeleting && index < currentText.length) {
    if (currentText.charAt(index) === "<") {
      if (currentText.substr(index, 4) === "<br>") {
        const br = document.createElement("br");
        typingElement.appendChild(br);
        index += 4;
      } else {
        const closingTagIndex = currentText.indexOf(">", index);
        const tagName = currentText
          .substring(index + 1, closingTagIndex)
          .split(" ")[0];
        const endTagIndex =
          currentText.indexOf(`</${tagName}>`, index) + `</${tagName}>`.length;
        const outerHTML = currentText.substring(index, endTagIndex);
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = outerHTML;
        const childElement = tempDiv.firstChild;

        if (tagName === "a") {
          childElement.target = "_blank";
          speed = 1; // Faster typing for <a> tag
        } else if (tagName === "span") {
          childElement.onclick = function () {
            const menuKey = childElement
              .getAttribute("onclick")
              .replace("handleMenuClick('", "")
              .replace("')", "");
            handleMenuClick(menuKey);
          };
          speed = 1; // Faster typing for <span> tag
        }

        typingElement.appendChild(childElement);
        index = endTagIndex;
      }
    } else {
      typingElement.innerHTML += currentText.charAt(index);
      index++;
    }

    setTimeout(typeDeleteAnimation, speed);
  }
}

function handleUserInput(event) {
  const key = event.key;
  if (key in menus && currentMenu !== key) {
    isDeleting = true;
    typeDeleteAnimation(() => {
      currentMenu = key;
      currentText = menus[key];
      index = 0;
      typeDeleteAnimation();
    });
  } else if ((key === "B" || key === "b") && currentMenu !== "main") {
    isDeleting = true;
    typeDeleteAnimation(() => {
      currentMenu = "main";
      currentText = menus.main;
      index = 0;
      typeDeleteAnimation();
    });
  }
}
