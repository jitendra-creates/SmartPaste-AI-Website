/* =========================================================
   SMARTPASTE AI — CINEMATIC WEBSITE INTERACTIONS
========================================================= */


/* ---------------------------------------------------------
   1. CREATE BACKGROUND PARTICLES
--------------------------------------------------------- */

const particlesContainer =
  document.getElementById("particles");


const particleCount = 65;


for (
  let i = 0;
  i < particleCount;
  i++
) {

  const particle =
    document.createElement("span");


  particle.className =
    "background-particle";


  const size =
    Math.random() * 2.4 + 0.8;


  const left =
    Math.random() * 100;


  const delay =
    Math.random() * -22;


  const duration =
    Math.random() * 14 + 13;


  const opacity =
    Math.random() * 0.55 + 0.2;


  const colors = [

    "#ffffff",

    "#a78bfa",

    "#55ddff",

    "#ed7cff"

  ];


  const color =
    colors[
      Math.floor(
        Math.random() *
        colors.length
      )
    ];


  particle.style.width =
    `${size}px`;


  particle.style.height =
    `${size}px`;


  particle.style.left =
    `${left}%`;


  particle.style.animationDelay =
    `${delay}s`;


  particle.style.setProperty(

    "--duration",

    `${duration}s`

  );


  particle.style.setProperty(

    "--opacity",

    opacity

  );


  particle.style.color =
    color;


  particle.style.background =
    color;


  particlesContainer.appendChild(
    particle
  );

}


/* ---------------------------------------------------------
   2. 3D MOUSE PARALLAX
--------------------------------------------------------- */

const visualStage =
  document.getElementById(
    "visualStage"
  );


const floatingCards =
  document.querySelectorAll(
    ".floating-card"
  );


let mouseX = 0;

let mouseY = 0;

let currentX = 0;

let currentY = 0;


if (visualStage) {

  visualStage.addEventListener(

    "mousemove",

    (event) => {

      const rect =
        visualStage
          .getBoundingClientRect();


      mouseX =

        (
          event.clientX -
          rect.left
        )

        / rect.width

        - 0.5;


      mouseY =

        (
          event.clientY -
          rect.top
        )

        / rect.height

        - 0.5;

    }

  );


  visualStage.addEventListener(

    "mouseleave",

    () => {

      mouseX = 0;

      mouseY = 0;

    }

  );

}


/* Smooth animation loop */

function animateParallax() {

  currentX +=

    (
      mouseX -
      currentX
    )

    * 0.055;


  currentY +=

    (
      mouseY -
      currentY
    )

    * 0.055;


  floatingCards.forEach(

    (card, index) => {

      const depth =

        Number(

          card.dataset.depth

        ) || 20;


      const moveX =

        currentX *

        depth;


      const moveY =

        currentY *

        depth;


      const rotateY =

        currentX *

        7;


      const rotateX =

        currentY *

        -6;


      /*
       Animation already exists
       in CSS, so this adds
       subtle depth using
       CSS custom properties.
      */

      card.style.setProperty(

        "--mouse-x",

        `${moveX}px`

      );


      card.style.setProperty(

        "--mouse-y",

        `${moveY}px`

      );


      card.style.setProperty(

        "--mouse-rotate-x",

        `${rotateX}deg`

      );


      card.style.setProperty(

        "--mouse-rotate-y",

        `${rotateY}deg`

      );

    }

  );


  requestAnimationFrame(
    animateParallax
  );

}


animateParallax();


/* ---------------------------------------------------------
   3. DOWNLOAD BUTTON TEMPORARY ACTION
--------------------------------------------------------- */

const windowsDownload =
  document.getElementById(
    "windowsDownload"
  );


const macDownload =
  document.getElementById(
    "macDownload"
  );


function temporaryDownloadMessage(

  event,

  platform

) {

  event.preventDefault();


  const button =
    event.currentTarget;


  const originalHTML =
    button.innerHTML;


  button.style.pointerEvents =
    "none";


  button.innerHTML = `

    <span
      style="
        display:flex;
        align-items:center;
        justify-content:center;
        width:100%;
        font-size:13px;
        font-weight:700;
      "
    >

      ${platform}
      download coming soon

    </span>

  `;


  setTimeout(

    () => {

      button.innerHTML =
        originalHTML;


      button.style.pointerEvents =
        "auto";

    },

    1800

  );

}


if (windowsDownload) {

  windowsDownload.addEventListener(

    "click",

    (event) =>

      temporaryDownloadMessage(

        event,

        "Windows"

      )

  );

}


if (macDownload) {

  macDownload.addEventListener(

    "click",

    (event) =>

      temporaryDownloadMessage(

        event,

        "macOS"

      )

  );

}


/* ---------------------------------------------------------
   4. SMALL TILT EFFECT FOR DOWNLOAD BUTTONS
--------------------------------------------------------- */

const downloadButtons =
  document.querySelectorAll(
    ".download-button"
  );


downloadButtons.forEach(

  (button) => {

    button.addEventListener(

      "mousemove",

      (event) => {

        const rect =

          button
            .getBoundingClientRect();


        const x =

          (
            event.clientX -
            rect.left
          )

          / rect.width

          - 0.5;


        const y =

          (
            event.clientY -
            rect.top
          )

          / rect.height

          - 0.5;


        button.style.transform =

          `

          translateY(-6px)

          scale(1.02)

          rotateX(${-y * 4}deg)

          rotateY(${x * 4}deg)

          `;

      }

    );


    button.addEventListener(

      "mouseleave",

      () => {

        button.style.transform =
          "";

      }

    );

  }

);


/* ---------------------------------------------------------
   5. PAGE LOAD CLASS
--------------------------------------------------------- */

window.addEventListener(

  "load",

  () => {

    document.body.classList.add(
      "page-loaded"
    );

  }

);