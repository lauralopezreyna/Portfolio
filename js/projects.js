/* =====================================================================
   THE ONE FILE YOU EDIT TO CHANGE CONTENT
   - SITE: your email and LinkedIn link (used in the footer and contact star)
   - PROJECTS: every project card and project page is built from this list
   - DRAWINGS: every polaroid in the sketchbook is built from this list

   Anything in [square brackets] is a placeholder. Replace it with your
   own text (and delete the brackets).
   ===================================================================== */

const SITE = {
  name: "Laura Lopez Reyna",
  email: "lauralopezreyna@college.harvard.edu",
  linkedin: "https://www.linkedin.com/in/lauralopezreyna/"   
};

/* ---------------------------------------------------------------------
   PROJECTS  (shown in this order on the home page; "next" buttons follow it)

   Images: put each file in images/projects/<id>/ using the names below.
   Until a file exists, the site shows a grey box that tells you the file
   name it is looking for.
   --------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "turf-wars-robot",
    file: "turf_wars_robot.sldasm",
    title: "ES51: Competition Robot",
    summary: "A sweeper-assisted scoop and a compact drivetrain, built for the Turf Wars competition.",
    course: "ES51",
    sub: "ES51 | Competition robot",
    cardText: "A sweeper-assisted scoop and a compact drivetrain, built to collect and score game pieces in the Turf Wars competition.",
    cardTools: "SolidWorks, CNC, lathe, 3D printing",
    image: "images/robot.jpg",
    team: "4",
    role: "CAD design, manufacturing & assembly, Mechanical analysis (drivetrain, ramp climbing, scoop arm)",
    tools: "SolidWorks, 3D printing, laser cutting, machining, assembly",
    story: {
      challenge: "Build a robot for Turf Wars that could pick up game pieces, carry them up ramps, and drop them in scoring zones. It had to fit inside an 11-inch cube at the start and use no more than six actuators.",
      did: "I calculated how much torque the drivetrain needed to climb the 15° and 30° ramps. I also calculated how much torque the scoop needed to lift the game pieces and checked how much the arm would bend under load.",
      hard: "Even after we made the scoop’s front edge steeper, it still had trouble picking up small pieces and heavy hockey pucks. We added a sweeper to push pieces into the scoop and made the scoop longer to guide them out during drop off.",
      ended: "The robot climbed both ramps in testing. During the competition, a gear shifted out of alignment and the right wheels lost power. We also had trouble controlling the scoop in both directions, so we couldn’t complete a scoring cycle.",
      again: "I’d run full 4 minute practice matches earlier with the same electronics we planned to compete with. That would give us time to catch problems that only showed up after repeated climbs, pickups, and drop offs."
    },
    stats: [
      { label: "Competition Result", value: "Unable to complete a scoring cycle" },
      { label: "Robot Weight", value: "6.63 lb" },
      { label: "Ramp Climb", value: "Climbed 15° and 30° ramps" }
    ],
    /* The first photo is the big one at the top of the page. */
    photos: [
      { src: "images/robot.png", label: "", caption: "Completed Turf Wars competition robot." },
      { src: "images/robotcad.png", label: "", caption: "SolidWorks model of the robot and its mechanical components." },
      { video: "images/videorobot.mp4", src: "", label: "", caption: "Prototype testing during the robot's development." }
      /*{ src: "images/projects/turf-wars-robot/photo-4.jpg", label: "", caption: "Optional: an early sketch shows how you think before the CAD.", wide: true }*/
    ]
  },

    {
    id: "origami-telescope",
    file: "origami_telescope.proj",
    title: "Origami Telescope Support Panel",
    summary: "A folding origami-style panel concept for a space-telescope support, built from eight rhombic panels joined by interleaved knuckle hinges.",
    course: "ES55",
    sub: "ES55 | CAD and fold test",
    cardText: "A foldable origami-inspired panel for a space-telescope support, modeled in SolidWorks with interleaved knuckle hinges.",
    cardTools: "SolidWorks, engineering drawings, assembly mates",
    image: "images/telescope_fold4.png",
    team: "1",
    role: "Designer",
    tools: "SolidWorks, engineering drawings, assembly mates, hinge design",
    story: {
      challenge: "Design a lightweight sandwich panel for a space-telescope support that can fold, using an origami pattern of rigid panels joined by hinges.",
      did: "I modeled the panels and hinges in SolidWorks. The sheet is a 2 by 4 layout of 100 mm rhombic panels with a 70° corner, 2 mm thick, joined by interleaved knuckle hinges: 8 mm knuckles, 9.7 mm long, four per edge, on 2 mm pins. That comes to 80 knuckles on 10 hinge lines. I also made the dimensioned drawings.",
      hard: "Getting the sheet to fold. My first layout looked right when flat but could not fold, because the hinge pins did not meet at the vertices, so the panels had to slide along their pins by more than the hinge clearance allowed. I fixed it by straightening the shared seam and shifting the knuckle slots on each panel.",
      ended: "I fixed the layout, and the 8-panel sheet assembles with the knuckles interleaved and no overlap. In the full SolidWorks assembly, the hinges would not all fold together, which I think comes from how SolidWorks handles closed hinge loops in its mates. To check the design itself, I built a 4-panel version, and it folds around the shared vertex with the knuckles staying interleaved.",
      again: "I'd run the full 8-panel sheet as a motion study, possibly with a different mate setup or simulation tool, and build a physical prototype to confirm the fold."
    },
    stats: [
      { label: "Panels", value: "8 parallelogram panels, 100 mm edges, 70° corner" },
      { label: "Hinges", value: "10 hinge lines, 80 interleaved knuckles" },
      { label: "Knuckle Size", value: "8 mm, 9.7 mm long, on 2 mm pins" }
    ],
    photos: [
      { src: "images/telescope_8panel.png", label: "", caption: "The full 8-panel sheet in SolidWorks, with every hinge's knuckles interleaved." },
      { video: "images/telescope_hinge_closeup.mp4", src: "", label: "", caption: "Close-up of the knuckle hinges folding. The knuckles from neighboring panels alternate along each pin." },
      { src: "images/telescope_fold4.png", label: "", caption: "A 4-panel unit folding at the shared vertex." },
      { video: "images/telescope_8panel.mp4", src: "", label: "", caption: "The 8-panel sheet closing in SolidWorks. Not every hinge folds, because of how the mates solve; the 4-panel unit above checks the fold." }
    ]
  },

  {
    id: "water-dispenser",
    file: "water_dispenser.proj",
    title: "Water Dispenser Sensor",
    summary: "An automatic filling station that measures the water height in a bottle and fills it to 15 mm below the rim, without the user choosing a size.",
    course: "ECE155",
    sub: "ECE155 | Finished",
    cardText: "An automatic bottle filling station that measures the water level and fills a bottle to just below the rim, without the user having to choose a size.",
    cardTools: "SolidWorks, laser cutting, Arduino, feedback control",
    image: "images/water_dispenser.png",
    team: "3",
    role: "Integration Lead",
    tools: "SolidWorks, laser cutting, Arduino, time-of-flight sensing, feedback control",
    story: {
      challenge: "Build an automatic water filling station that detects a container’s height and fills it just below the rim, without the user having to select a size.",
      did: "As Integration Lead, I handled subsystem assembly, integration, and experimental testing. Our team built a laser-cut plywood tower holding a time-of-flight sensor, an Arduino, and a pump, plus a feedback controller that fills the bottle to 15 mm below the rim.",
      hard: "Sensing the water level was the hardest part. While the pump runs, its jet churns the surface and the sensor reads the water too deep, by up to about 40 mm. The error fades a few seconds after the pump stops, so our final controller pauses the pump to take a calm reading before it stops.",
      ended: "It works! The final controller filled a 1250 mL bottle from empty in 80 s and from half full in 55 s, ending about 3 mm from the target by the sensor's own reading (the tolerance was 12.7 mm), with no spill. It also worked live at Demo Day. It only works with opaque bottles, because the sensor can't see the water through a clear one.",
      again: "I'd find a way to read the water level while the pump is running, such as a tube that ends below the water line, so the pump wouldn't have to pause. Testing disturbance rejection and a second bottle is the next step."
    },
    stats: [
      { label: "Dispense Accuracy", value: "Within 3 mm of the target" },
      { label: "Bottles Tested", value: "1 bottle (1250 mL)" },
      { label: "Dispense Time", value: "80 s from empty, 55 s half full" }
    ],
    photos: [
      { src: "images/ece155water.jpg", label: "", caption: "The completed dispenser prototype." },
      { video: "images/ece155demo.mp4", src: "", label: "", caption: "The station fills a bottle on its own. The LED ring at the top shows the fill arc, then blue during the calm check, then green when done. 37 s." },
      /*{ src: "images/projects/water-dispenser/photo-3.jpg", label: "", caption: "Testing with different cup sizes." },
      { src: "images/projects/water-dispenser/photo-4.jpg", label: "", caption: "Prototype phase", wide: true }*/
    ]
  },

  {
    id: "leslie-speaker",
    file: "leslie_speaker.stl",
    title: "Motorized Leslie Speaker",
    summary: "A gear-driven rotating drum for a motorized Leslie speaker.",
    course: "GenEd-1080",
    sub: "GenEd-1080 | Motorized Leslie speaker",
    cardText: "A 4:1 gear system to bring a 10 RPM motor toward a 40 RPM rotating drum, plus a lot of iterating on wobble and alignment.",
    cardTools: "SolidWorks, 3D printing, laser cutting, gear design",
    image: "images/speaker.jpg",
    team: "2",
    role: "Mechanical Engineering lead",
    tools: "SolidWorks, 3D printing, laser cutting",
    story: {
      challenge: "We had a 10 RPM motor and wanted to use it to build a Leslie speaker. Our goal was to get the drum to spin at around 40 RPM so we could hear the doppler effect as it turned.",
      did: "I figured out the gear sizes we needed to get a 4x speed increase. I designed the 48 tooth and 12 tooth gears in SolidWorks, along with the drum and housing. We 3D printed the gears and drum and laser cut the housing.",
      hard: "The drum kept tipping as it spun. It would rub against the housing, and the gears would slip out of alignment. We ran the shaft all the way through the base and added shaft collars, which helped it spin a little longer.",
      ended: "The speaker played audio, and the gears sped up the drum when it stayed upright. It only made it about six turns before getting stuck, so we didn’t get the sound effect we were going for.",
      again: "I’d add a bearing at the top of the shaft and make the drum lighter. Once it could spin without getting stuck, I’d try higher speeds to see when I could hear the effect."
    },
    stats: [
      { label: "Gear Ratio", value: "4:1" },
      { label: "Motor Speed", value: "10 RPM" },
      { label: "Target Drum Speed", value: "40 RPM" }
    ],
    photos: [
      { src: "images/speaker1.jpg", label: "", caption: "The final prototype." },
      /*{ src: "images/projects/leslie-speaker/photo-2.jpg", label: "", caption: "CAD of the gear system and rotating drum." },*/
      { video: "images/speaker.mp4", src: "", label: "", caption: "Testing." }
      /*{ src: "images/projects/leslie-speaker/photo-4.jpg", label: "", caption: "Optional: an early sketch shows how you think before the CAD.", wide: true }*/
    ]
  },

  {
    id: "egg-drop",
    file: "egg_drop_lander.proj",
    title: "Under Eggineered",
    summary: "Our entry for the Egg Drop Suspension Design Challenge: a lander with four spring-damper legs, modeled as a mass-spring-damper system.",
    course: "ES125",
    sub: "ES125 | Egg drop suspension",
    cardText: "A spring damper suspension lander for an egg drop challenge. I did the vibration calculations and the egg survived a 2 ft drop.",
    cardTools: "3D printing, vibration modeling, calculations",
    image: "images/eggdropfinal.png",
    team: "4",
    role: "Calculations",
    tools: "3D printing, vibration modeling, calculations",
    story: {
      challenge: "Design a suspension that protects an egg when its lander is dropped.",
      did: "I did calculations for our model. As a team of four, we simplified a complex suspension idea into four spring-damper legs and modeled the lander as a mass-spring-damper system, working out its equivalent stiffness and damping, impact speed, and predicted acceleration.",
      hard: "The calculations were the hardest part. I had to work out how four angled spring-damper legs act together, as an equivalent stiffness and damping, and turn that into equations of motion for the lander.",
      ended: "The egg survived a 2 ft drop. Our model was set up for a 5 ft drop and predicted an overdamped response (damping ratio 1.47) with an initial acceleration of about 60 g.",
      again: "I'd test a version with less damping, or none at all, to see how much the dampers really help. Our model showed the system was overdamped (damping ratio 1.47), so it's possible we didn't need as much damping as we used."
    },
    stats: [
      { label: "Tested Drop Height", value: "2 ft (egg survived)" },
      { label: "Damping Ratio", value: "1.47 (overdamped)" },
      { label: "Predicted Acceleration", value: "About 60 g (5 ft drop)" }
    ],
    photos: [
      { src: "images/eggdropfinal.png", label: "", caption: "The finished lander: a plywood base, four spring dampers, and an acrylic top plate." },
      /*{ src: "images/projects/egg-drop/photo-2.jpg", label: "[PHOTO: the 3D-printed parts]", caption: "The 3D-printed parts I made." },
      { src: "images/projects/egg-drop/photo-3.jpg", label: "[IMAGE: the calculations]", caption: "The model: equivalent stiffness and damping, impact speed, and the equations of motion." },
      { src: "images/projects/egg-drop/photo-4.jpg", label: "[PHOTO: building process]", caption: "Assembling and testing the lander.", wide: true }*/ 
    ]
  },

    {
    id: "sundial",
    file: "sundial.sldprt",
    title: "Sun-Shaped Sundial",
    summary: "A sun-shaped sundial designed in SolidWorks for the latitude of Cambridge, Massachusetts.",
    course: "ES55",
    sub: "ES55 | Industrial design",
    cardText: "A sun-shaped sundial with curved rays, designed in SolidWorks for Cambridge, Massachusetts, with the gnomon angled at 42.4° to match the latitude.",
    cardTools: "SolidWorks, splines, concept screening, prototyping",
    image: "images/projects/sundial/card.png",
    team: "Individual",
    role: "Everything: concepts, CAD, and a low-fidelity prototype",
    tools: "SolidWorks (splines), plasticine prototyping",
    story: {
      challenge: "Design a sundial that is accurate, readable, stable, and nice to look at, so customers could both use it and display it.",
      did: "I came up with three concepts (a traditional circular pocket sundial, a vertical sundial, and a sun-shaped one), screened them on portability, function, appearance, and ease of manufacturing, and chose the sun shape. I modeled it in SolidWorks with a 5 in face, curved rays drawn with splines, and a 1.5 in gnomon angled at 42.4°. I then made a plasticine prototype to think through how it would be made.",
      hard: "Drawing the curved rays with splines was the hardest part. I hadn't used that SolidWorks feature before, and it took some practice.",
      ended: "I finished the CAD design and a low-fidelity plasticine prototype, and concluded that 3D printing would be the best way to make it, since the curved rays could be printed straight from the CAD model without a mold.",
      again: "I'd make the gnomon adjustable with a hinge, but the hour markings would also have to change, so I'd design swappable faces for different latitudes. For now I kept it fixed to keep the design simple."
    },
    stats: [
      { label: "Face Diameter", value: "5 in" },
      { label: "Gnomon", value: "1.5 in tall, 42.4°" },
      { label: "Designed For", value: "Cambridge, MA" }
    ],
    photos: [
      { src: "images/projects/sundial/photo-1.jpg", label: "[IMAGE: CAD model]", caption: "SolidWorks model of the sun-shaped sundial." },
      { src: "images/projects/sundial/photo-2.jpg", label: "[PHOTO: plasticine prototype]", caption: "The low-fidelity plasticine prototype." },
      { src: "images/projects/sundial/photo-3.jpg", label: "[IMAGE: concept sketches]", caption: "The three concepts I compared." },
      { src: "images/projects/sundial/photo-4.jpg", label: "[IMAGE: the gnomon]", caption: "The gnomon, angled at 42.4° for Cambridge.", wide: true }
    ]
  },

  {
    id: "portafilter-teardown",
    file: "portafilter_teardown.pdf",
    title: "Portafilter Teardown",
    summary: "A reverse-engineering teardown of a Nuova Simonelli espresso portafilter.",
    course: "ES55",
    sub: "ES55 | Reverse engineering",
    cardText: "I took a Nuova Simonelli portafilter apart, built its bill of materials, and found where the cost really hides: steel machining.",
    cardTools: "teardown, BOM, cost estimation, DFM",
    image: "images/portafilter.jpg",
    team: "2",
    role: "Teardown and Cost Estimation",
    tools: "Product teardown, bill of materials (BOM), cost estimation, design for manufacturing (DFM)",
    story: {
      challenge: "Take apart a Nuova Simonelli portafilter, figure out how its parts were made, and estimate what it costs to manufacture.",
      did: "I took the portafilter apart, documented its eight components, and helped estimate material and labor costs for a batch of 1,000 units.",
      hard: "It was easier to count the parts than to tell how they were made. The handle, for example, looked like a simple plastic part from the outside, but taking it apart revealed a metal counterweight. We had to make some assumptions about the materials and manufacturing steps to put together a cost estimate.",
      ended: "We estimated a cost of $16.65 per portafilter, with $10.35 coming from steel machining. To bring that down, we proposed casting the head close to its final shape and machining only the surfaces that need a precise fit or seal.",
      again: "I’d get quotes for both the machined and cast versions of the head to see whether casting would actually save money at 1,000 units."
    },
    stats: [
      { label: "Largest Cost", value: "Steel machining (62% of estimated cost)" },
      { label: "Parts in the BOM", value: "8" },
      { label: "Estimated Cost per Unit", value: "$16.65 at 1,000 units" }
    ],
    photos: [
      { src: "images/portafilter_main.png", label: "", caption: "The Nuova Simonelli portafilter." },
      { src: "images/portafilter_dis.png", label: "", caption: "Every part laid out after the teardown." },
      { src: "images/porta_bom.png", label: "", caption: "The bill of materials and where the cost goes." },
      /*{ src: "images/projects/portafilter-teardown/photo-4.jpg", label: "[YOUR CONCEPT SKETCH]", caption: "Optional: a sketch of a lower-cost design.", wide: true }*/
    ]
  },

  {
    id: "print-tray",
    file: "print_tray.proj",
    title: "Print Collection Tray",
    summary: "A simple tray for a Formlabs nylon printer that collects and transports finished prints.",
    course: "Personal Project",
    sub: "Finished | CAD design",
    cardText: "A simple tray, designed in CAD, that collects and transports prints from a Formlabs FUSE printer.",
    cardTools: "solidworks",
    image: "images/print_tray.png",
    team: "Individual",
    role: "Designer",
    tools: "solidworks, PRUSA 3D printer",
    story: {
      challenge: "Design a stackable tray to carry finished nylon prints from the Formlabs Fuse to the post processing area. Small parts needed to be easy to pick up out of the tray.",
      did: "I designed the tray in SolidWorks and printed it in PLA on a Prusa. I sloped the inside walls so it was easier to get my fingers around small parts and rounded the edges for easier handling.",
      hard: "The stacking tabs fit too tightly in the first print, so the trays were hard to pull apart. I made the slots slightly larger to give the tabs more clearance.",
      ended: "The finished tray carries nylon prints between workstations, and the revised slots let the trays stack and come apart more easily.",
      again: "I’d try a rail that lets one tray slide onto another from the side. It would take up some usable space, but I’d like to see if it makes the trays easier to separate."
    },
    stats: [
      { label: "Tray Capacity", value: "150 x 150 x 50 mm" },
      { label: "Material", value: "PLA" },
      { label: "Status", value: "Finished" }
    ],
    photos: [
      { src: "images/tray_top.png", label: "[PHOTO: the tray]", caption: "CAD model of the tray." },
      /*{ src: "images/projects/print-tray/photo-2.jpg", label: "[IMAGE: CAD model]", caption: "CAD model of the tray." },
      { src: "images/projects/print-tray/photo-3.jpg", label: "[VIDEO: tray in use]", caption: "The tray collecting and carrying prints." },*/
    ]
  }

  /* -------------------------------------------------------------------
     SAVED FOR LATER: the lunar rover and sundial. To add one back, copy
     its block out of this comment and paste it just above the closing
     bracket of the list, with a comma after the block above it. Then add
     its images to images/projects/.

  ,{
    id: "lunar-rover",
    file: "lunar_rover.proj",
    title: "Lunar Rover Prototype",
    summary: "A prototype rover, an early hands-on step toward lunar robotics.",
    course: "ES55",
    sub: "ES55 | In progress",
    cardText: "A prototype lunar rover, an early hands-on step toward lunar robotics.",
    cardTools: "[tools and skills used]",
    image: "images/projects/lunar-rover/card.png",
    team: "[team size]",
    role: "[your role]",
    tools: "[tools and skills used]",
    story: {
      challenge: "[What the rover needs to do, and the constraints you're designing around.]",
      did: "[What you designed, built, or programmed.]",
      hard: "[What didn't work the first time, and what you changed.]",
      ended: "[How it turned out, and what's next.]",
      again: "[One thing you'd do differently.]"
    },
    stats: [
      { label: "Terrain Tested", value: "[surface or slope]" },
      { label: "Rover Mass", value: "[mass]" },
      { label: "Drive Speed", value: "[speed]" }
    ],
    photos: [
      { src: "images/projects/lunar-rover/photo-1.jpg", label: "[PHOTO: the rover]", caption: "The rover prototype." },
      { src: "images/projects/lunar-rover/photo-2.jpg", label: "[IMAGE: CAD model]", caption: "CAD model of the rover and its mechanical components." },
      { src: "images/projects/lunar-rover/photo-3.jpg", label: "[VIDEO: it driving]", caption: "Driving tests during development." },
      { src: "images/projects/lunar-rover/photo-4.jpg", label: "[YOUR CONCEPT SKETCH]", caption: "Optional: an early sketch shows how you think before the CAD.", wide: true }
    ]
  },
  {
    id: "sundial",
    file: "sundial.proj",
    title: "Sundial",
    summary: "A sundial designed in CAD for ES55.",
    course: "ES55",
    sub: "ES55 | CAD | In progress",
    cardText: "A sundial I'm designing in CAD.",
    cardTools: "[tools and skills used]",
    image: "images/projects/sundial/card.png",
    team: "[team size]",
    role: "[your role]",
    tools: "[tools and skills used]",
    story: {
      challenge: "[What the sundial needs to do, and the constraints you're designing around.]",
      did: "[What you designed, built, or programmed.]",
      hard: "[What didn't work the first time, and what you changed.]",
      ended: "[How it turned out, and what's next.]",
      again: "[One thing you'd do differently.]"
    },
    stats: [
      { label: "Designed For", value: "[latitude or location]" },
      { label: "Material", value: "[material]" },
      { label: "Status", value: "In progress" }
    ],
    photos: [
      { src: "images/projects/sundial/photo-1.jpg", label: "[PHOTO: the sundial]", caption: "The sundial, or a render of it." },
      { src: "images/projects/sundial/photo-2.jpg", label: "[IMAGE: CAD model]", caption: "CAD model of the sundial." },
      { src: "images/projects/sundial/photo-3.jpg", label: "[VIDEO: CAD walkthrough]", caption: "A turntable or walkthrough of the model." },
      { src: "images/projects/sundial/photo-4.jpg", label: "[YOUR CONCEPT SKETCH]", caption: "Optional: an early sketch shows how you think before the CAD.", wide: true }
    ]
  }
  ------------------------------------------------------------------- */
];

/* ---------------------------------------------------------------------
   DRAWINGS  (the polaroids in the sketchbook)
   - title:   the handwritten title under the picture
   - medium:  what it was made with
   - meta:    year and size, or anything else
   - src:     the image file (put it in images/drawings/)
   - project: optional. Put a project id (like "turf-wars-robot") to add a
              "see the project" link to the enlarged view.
   --------------------------------------------------------------------- */
const DRAWINGS = [
  { title: "Light of Love",   medium: "digital: procreate",    meta: "2026", src: "images/light_of_love.png", project: "" },
  { title: "BDAY!!!",   medium: "color pencils & markers",   meta: "2024", src: "images/BDAY!!!.png", project: "" },
  { title: "Walter White", medium: "pencil",   meta: "2025", src: "images/walter_white.png", project: "" },
  { title: "Transformation",  medium: "ink",            meta: "2024", src: "images/transformation.jpg", project: "" },
  { title: "Headshot",  medium: "ink & marker",            meta: "2025", src: "images/headshot.png", project: "" },
  { title: "Take Flight",  medium: "pencil",            meta: "2025", src: "images/take_flight.JPG", project: "" },
  { title: "Pocket Change",  medium: "color pencils & pencil",            meta: "2023", src: "images/pocket_change.png", project: "" },
  { title: "Geared Dragon",  medium: "pencil",            meta: "[2022", src: "images/geared_dragon.png", project: "" }
];
