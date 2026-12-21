/* =====================================================
   PRINTFIX - Device repair guide
   Categories: Printer, Projector, Scanner, Laptop
   ===================================================== */

/* ======================================
   DARK MODE
   ====================================== */

const rootEl = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

function paintThemeButton() {
    const dark = rootEl.getAttribute("data-theme") === "dark";
    themeBtn.textContent = dark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeBtn.title = dark ? "Switch to light mode" : "Switch to dark mode";
}

themeBtn.addEventListener("click", () => {
    const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    rootEl.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
    paintThemeButton();
});

paintThemeButton();

/* ======================================
   CATEGORIES
   ====================================== */

const CATEGORIES = [
    { id: "Printer",   label: "Printers",   icon: "🖨️", singular: "Printer" },
    { id: "Projector", label: "Projectors", icon: "📽️", singular: "Projector" },
    { id: "Scanner",   label: "Scanners",   icon: "📠", singular: "Scanner" },
    { id: "Laptop",    label: "Laptops",    icon: "💻", singular: "Laptop" }
];

/* Short labels for the device family a step applies to */
const FAMILY_LABEL = {
    inktank: "Ink tank", inkjet: "Cartridge inkjet", laser: "Laser", dot: "Dot matrix",
    lamp: "Lamp projector", led: "LED projector",
    flatbed: "Flatbed", adf: "Sheet-fed / ADF",
    laptop: "Standard laptop", thinkpad: "ThinkPad", gaming: "Gaming laptop"
};

/* ======================================
   DEVICE DATABASE
   ====================================== */

const devices = [];

function add(category, brand, family, list) {
    list.forEach(item => {
        // item: [model, type, optionalFamilyOverride, extraFlags]
        devices.push(Object.assign(
            { category, brand, model: item[0], type: item[1], family: item[2] || family },
            item[3] || {}
        ));
    });
}

/* ---------- PRINTERS ---------- */

add("Printer", "Epson", "inktank", [
    ["EcoTank L1110", "Ink Tank Printer (print only)"],
    ["EcoTank L1210", "Ink Tank Printer (print only)"],
    ["L120", "Ink Tank Printer (print only)"],
    ["L121", "Ink Tank Printer (print only)"],
    ["EcoTank L3110", "Ink Tank All-in-One"],
    ["EcoTank L3150", "Wireless Ink Tank All-in-One"],
    ["EcoTank L3210", "Ink Tank All-in-One"],
    ["EcoTank L3250", "Wi-Fi Ink Tank All-in-One"],
    ["L360", "Ink Tank All-in-One"],
    ["L805", "6-Color Photo Ink Tank Printer"],
    ["EcoTank L5290", "Wi-Fi All-in-One with ADF"],
    ["EcoTank L6190", "Wi-Fi Duplex All-in-One with ADF"],
    ["LX-310", "9-Pin Dot Matrix", "dot"],
    ["FX-890II", "9-Pin Dot Matrix", "dot"],
    ["LQ-310", "24-Pin Dot Matrix", "dot"],
    ["LQ-690", "24-Pin Dot Matrix", "dot"]
]);

add("Printer", "HP", "inkjet", [
    ["DeskJet 2720", "Inkjet All-in-One"],
    ["DeskJet Ink Advantage 2775", "Inkjet All-in-One"],
    ["Ink Tank 315", "Ink Tank All-in-One", "inktank"],
    ["Ink Tank 415", "Wireless Ink Tank All-in-One", "inktank"],
    ["Smart Tank 515", "Wireless Smart Tank All-in-One", "inktank"],
    ["Smart Tank 750", "Wireless Smart Tank All-in-One with ADF", "inktank"],
    ["Laser 107a", "Monochrome Laser", "laser"],
    ["LaserJet Pro M15w", "Monochrome Laser", "laser"],
    ["LaserJet Pro M404dn", "Monochrome Laser", "laser"],
    ["LaserJet Pro MFP M428fdw", "Monochrome Laser All-in-One", "laser"],
    ["Color LaserJet Pro M454dn", "Color Laser", "laser"]
]);

add("Printer", "Canon", "inktank", [
    ["PIXMA G1010", "MegaTank Printer (print only)"],
    ["PIXMA G2010", "MegaTank All-in-One"],
    ["PIXMA G2020", "MegaTank All-in-One"],
    ["PIXMA G3010", "Wireless MegaTank All-in-One"],
    ["PIXMA G3020", "Wireless MegaTank All-in-One"],
    ["PIXMA G4010", "Wireless MegaTank All-in-One with Fax"],
    ["PIXMA E410", "Inkjet All-in-One", "inkjet"],
    ["PIXMA MG2570S", "Inkjet All-in-One", "inkjet"],
    ["PIXMA TS3340", "Wireless Inkjet All-in-One", "inkjet"],
    ["imageCLASS LBP6030", "Monochrome Laser", "laser"],
    ["imageCLASS MF3010", "Monochrome Laser All-in-One", "laser"]
]);

add("Printer", "Brother", "inktank", [
    ["DCP-T420W", "Ink Tank All-in-One"],
    ["DCP-T520W", "Wireless Ink Tank All-in-One"],
    ["DCP-T720DW", "Duplex Ink Tank All-in-One"],
    ["DCP-T820DW", "Duplex Ink Tank All-in-One"],
    ["MFC-T920DW", "Ink Tank Multifunction with ADF"],
    ["HL-1210W", "Monochrome Laser", "laser"],
    ["HL-L2321D", "Monochrome Laser", "laser"],
    ["HL-L2350DW", "Monochrome Laser", "laser"],
    ["DCP-L2540DW", "Monochrome Laser All-in-One", "laser"],
    ["MFC-L2750DW", "Monochrome Laser Multifunction", "laser"]
]);

/* ---------- PROJECTORS ---------- */

add("Projector", "Epson", "lamp", [
    ["EB-X06", "3LCD Lamp Projector"],
    ["EB-X49", "3LCD Lamp Projector"],
    ["EB-W49", "3LCD Lamp Projector (WXGA)"],
    ["EB-E01", "3LCD Lamp Projector"],
    ["EB-FH06", "3LCD Lamp Projector (Full HD)"]
]);

add("Projector", "BenQ", "lamp", [
    ["MS550", "DLP Lamp Projector"],
    ["MX550", "DLP Lamp Projector"],
    ["MH550", "DLP Lamp Projector (Full HD)"],
    ["TH585", "DLP Lamp Projector (Full HD)"],
    ["TK700", "4K DLP Lamp Projector"]
]);

add("Projector", "Optoma", "lamp", [
    ["HD146X", "DLP Lamp Projector (Full HD)"],
    ["X343", "DLP Lamp Projector"],
    ["UHD38", "4K DLP Lamp Projector"]
]);

add("Projector", "ViewSonic", "lamp", [
    ["PA503S", "DLP Lamp Projector"],
    ["PA503W", "DLP Lamp Projector (WXGA)"],
    ["PX701HD", "DLP Lamp Projector (Full HD)"]
]);

add("Projector", "Acer", "lamp", [
    ["X1123H", "DLP Lamp Projector"],
    ["X1128H", "DLP Lamp Projector"],
    ["H6517BD", "DLP Lamp Projector (Full HD)"],
    ["C202i", "LED Portable Projector", "led"]
]);

/* ---------- SCANNERS ---------- */

add("Scanner", "Epson", "flatbed", [
    ["Perfection V19", "Flatbed Scanner"],
    ["Perfection V39", "Flatbed Scanner"],
    ["Perfection V600 Photo", "Flatbed Photo Scanner"],
    ["WorkForce DS-530 II", "Sheet-fed Document Scanner", "adf"],
    ["WorkForce DS-770 II", "Duplex Sheet-fed Document Scanner", "adf"]
]);

add("Scanner", "Canon", "flatbed", [
    ["CanoScan LiDE 300", "Flatbed Scanner"],
    ["CanoScan LiDE 400", "Flatbed Scanner"],
    ["CanoScan 9000F Mark II", "Flatbed Photo Scanner"],
    ["imageFORMULA DR-C225 II", "Sheet-fed Document Scanner", "adf"],
    ["imageFORMULA DR-C240", "Sheet-fed Document Scanner", "adf"]
]);

add("Scanner", "HP", "adf", [
    ["ScanJet Pro 2000 s2", "Sheet-fed Document Scanner"],
    ["ScanJet Pro 3000 s4", "Sheet-fed Document Scanner"],
    ["ScanJet Pro 2500 f1", "Flatbed Scanner with ADF", "flatbed", { adf: true }],
    ["ScanJet Enterprise Flow 5000 s5", "Sheet-fed Document Scanner"]
]);

add("Scanner", "Brother", "adf", [
    ["ADS-1200", "Compact Sheet-fed Scanner"],
    ["ADS-1700W", "Wireless Sheet-fed Scanner"],
    ["ADS-2200", "Desktop Sheet-fed Scanner"],
    ["ADS-2700W", "Wireless Duplex Sheet-fed Scanner"]
]);

/* ---------- LAPTOPS (Lenovo and Acer only) ---------- */

add("Laptop", "Lenovo", "laptop", [
    ["IdeaPad 3 (15)", "Everyday Laptop"],
    ["IdeaPad Slim 3", "Everyday Slim Laptop"],
    ["IdeaPad Slim 5", "Slim Laptop"],
    ["V15", "Business Laptop"],
    ["Yoga Slim 7", "Premium Slim Laptop"],
    ["ThinkPad E14", "Business Laptop", "thinkpad"],
    ["ThinkPad L14", "Business Laptop", "thinkpad"],
    ["ThinkPad T14", "Business Laptop", "thinkpad"],
    ["ThinkPad X1 Carbon", "Ultraportable Business Laptop", "thinkpad"],
    ["IdeaPad Gaming 3", "Gaming Laptop", "gaming"],
    ["LOQ 15", "Gaming Laptop", "gaming"],
    ["Legion 5", "Gaming Laptop", "gaming"]
]);

add("Laptop", "Acer", "laptop", [
    ["Aspire 3 (A315)", "Everyday Laptop"],
    ["Aspire 5 (A515)", "Everyday Laptop"],
    ["Aspire 7", "Performance Laptop"],
    ["Extensa 15", "Business Laptop"],
    ["TravelMate P2", "Business Laptop"],
    ["Swift 3", "Slim Laptop"],
    ["Swift Go 14", "Slim Laptop"],
    ["Nitro 5 (AN515)", "Gaming Laptop", "gaming"],
    ["Nitro V 15", "Gaming Laptop", "gaming"],
    ["Predator Helios 300", "Gaming Laptop", "gaming"],
    ["Predator Helios Neo 16", "Gaming Laptop", "gaming"]
]);

/* ======================================
   TROUBLESHOOTING DATABASE
   Steps are listed in the order they should be checked:
   simple and safe checks first, technician work last.
   s(check, cause, diagnose, fix, verify, level, appliesTo)
   level: basic | intermediate | technician
   ====================================== */

const s = (check, cause, diagnose, fix, verify, level = "basic", only = null) =>
    ({ check, cause, diagnose, fix, verify, level, only });

const LEVEL_LABEL = {
    basic: "Basic · anyone can do this",
    intermediate: "Intermediate · opens the device",
    technician: "Technician · qualified person only"
};

const PROBLEMS = {};

/* ---------------------- PRINTER ---------------------- */

PROBLEMS.Printer = [
    {
        id: "power", icon: "⚡", title: "Printer Won't Turn On", description: "No lights, no sound, no response.",
        steps: [
            s("Electrical outlet",
              "The wall outlet, extension cord or surge protector has no power or a loose connection.",
              "Plug a lamp or phone charger into the same outlet. Then plug the printer directly into a different wall outlet, without an extension or surge protector.",
              "Use an outlet that is confirmed working. If the outlet is dead, check the circuit breaker. Have a faulty outlet repaired by a licensed electrician.",
              "Connect the printer to the working outlet and press the power button. The power light should turn on."),
            s("Power cord or power adapter",
              "The cord may be broken inside, damaged, or not fully seated. Some models use an external power adapter instead of a plain cord.",
              "Inspect the cord, plug and printer inlet for cuts, burn marks or looseness. For an external adapter, check the cable and the adapter itself. Try a known-good compatible cord or adapter with the same rating.",
              "Replace a damaged cord or adapter with the correct rated replacement. Never tape or bypass a damaged mains cord.",
              "Reconnect the replacement and press the power button. The printer should start."),
            s("Power supply board",
              "The internal power supply may have a blown fuse, failed capacitors or no output. Some printers have a separate supply board, others combine it with the mainboard.",
              "With the printer unplugged and opened, look for burn marks, bulging capacitors or a burnt smell. Measuring output voltage means live testing, which only a qualified technician should do using the model's service manual.",
              "Repair or replace the faulty power supply board with the correct part. Never bypass or replace a fuse with a higher rating.",
              "After safe reassembly, power on. Check that the printer starts and runs without unusual heat, smell or noise.",
              "technician"),
            s("Power button and control panel",
              "The power button, its switch, or the panel cable may be damaged or disconnected.",
              "Press the button several times and listen for a click. With the printer unplugged, inspect the panel flat cable and connector for looseness.",
              "Reseat the panel cable. Replace the panel or switch assembly if the button is faulty.",
              "Reassemble and test the power button.",
              "intermediate"),
            s("Internal power connectors and wiring",
              "A loose or damaged internal connector or wire harness can interrupt power between the supply and the mainboard.",
              "With the printer unplugged, inspect accessible connectors and wires for loose seating, heat damage or broken wires.",
              "Reseat connectors following the service manual. Replace damaged wiring or connectors with the correct parts.",
              "Reassemble fully and do a normal startup test.",
              "intermediate"),
            s("Mainboard",
              "The main logic board may have failed power circuits or other faulty components.",
              "Only after the outlet, cord, power supply and connectors are confirmed good, a qualified technician can diagnose the board using the model's service data.",
              "Repair the identified fault or replace the mainboard with the correct compatible board.",
              "Test startup, indicator lights, initialization and run a self-test print.",
              "technician")
        ]
    },
    {
        id: "paper", icon: "📄", title: "Paper Jam / Won't Feed", description: "Paper is stuck or the printer won't pick it up.",
        steps: [
            s("Paper loading and paper type",
              "Overloaded tray, loose paper guides, damp or curled paper, or a size the printer does not support.",
              "Check how many sheets are loaded, whether the guides touch the stack, and whether the paper is flat and dry.",
              "Remove excess sheets, fan the stack, align the guides and use supported paper.",
              "Print several pages and watch whether paper feeds smoothly.",
              "basic", ["inktank", "inkjet", "laser"]),
            s("Paper feed mode and tractor",
              "Dot matrix printers use friction feed or a tractor. Wrong lever position, misaligned holes or wrong paper thickness setting cause jams.",
              "Check the feed lever position, tractor pin alignment and the paper thickness lever.",
              "Re-seat the continuous paper on the tractor pins, set the correct feed mode and adjust the paper thickness lever.",
              "Run the self-test and check the paper advances evenly.",
              "basic", ["dot"]),
            s("Paper path obstruction",
              "Torn paper pieces, staples, clips or other objects block the paper path.",
              "Turn off and unplug. Open the covers and rear door and look along the paper path with a flashlight.",
              "Pull stuck paper gently in the direction of travel. Remove all torn pieces. Do not force rollers or use sharp tools.",
              "Close all covers and print a test page.",
              "basic"),
            s("Pickup roller",
              "The pickup roller may be dirty, glazed or worn, so it cannot grip paper.",
              "Inspect the accessible roller for dust, shine or flat spots.",
              "Clean it using the manufacturer's recommended method. Replace the roller if worn or damaged.",
              "Load paper and run several pickup tests.",
              "intermediate"),
            s("Separation pad",
              "A worn or dirty pad causes several sheets to feed at once.",
              "Check whether the printer picks up two or more sheets together.",
              "Clean or replace the separation pad following the service instructions.",
              "Test with a small stack and check for double feeding.",
              "intermediate", ["inktank", "inkjet", "laser"]),
            s("Fuser and exit area",
              "In laser printers, paper can wrap around the fuser or stop at the exit rollers.",
              "Let the printer cool for at least 30 minutes. Open the rear or fuser cover and look for paper near the fuser.",
              "Remove stuck paper carefully. Do not touch the hot fuser. Replace the fuser if it keeps wrapping paper.",
              "Print a test page and check it exits cleanly.",
              "intermediate", ["laser"]),
            s("Paper sensor",
              "A dirty, stuck or faulty sensor can report a jam when there is none.",
              "Check the sensor and its flag using the service manual for your model.",
              "Clean the sensor using the approved method, free a stuck flag or replace the sensor.",
              "Restart the printer and confirm the jam message is gone.",
              "intermediate"),
            s("Feed motor and gears",
              "A broken gear, failed motor or drive fault cannot turn the feed rollers.",
              "With the printer unplugged, inspect accessible gears for broken teeth and listen for clicking when feeding.",
              "Replace damaged gears, the motor or the drive assembly as the service manual specifies.",
              "Run a paper feed test and confirm normal operation.",
              "technician")
        ]
    },
    {
        id: "quality", icon: "🖨️", title: "Poor Print Quality", description: "Faded, blurry, streaked or missing colors.",
        steps: [
            s("Ink or toner level",
              "Ink or toner is low, a tank is empty, or a cartridge is not seated.",
              "Check ink levels (look at the tanks on tank models), cartridge status or toner warnings.",
              "Refill with the correct ink, or replace the cartridge or toner. Re-seat the cartridge.",
              "Print a test page and check density and consistency."),
            s("Paper type and print settings",
              "Wrong paper type setting, draft or economy mode, or unsuitable paper makes prints look faded or smudged.",
              "Check the print quality, paper type and color settings in the print dialog.",
              "Choose the correct paper type and standard or high quality. Use paper suited to the printer.",
              "Print the same document again and compare."),
            s("Clogged printhead or nozzles",
              "Dried ink can block nozzles, leaving gaps, missing colors or streaks.",
              "Print a nozzle check pattern from the printer utility and look for broken or missing lines.",
              "Run the manufacturer's head cleaning. Do not repeat it excessively because it uses ink and fills the waste pads. If it persists, have the head serviced.",
              "Print another nozzle check and compare.",
              "basic", ["inktank", "inkjet"]),
            s("Printhead alignment",
              "Misaligned head causes blurry text, double images and wavy lines.",
              "Print the alignment pattern from the utility.",
              "Run the built-in head alignment procedure.",
              "Print a document and check that text and lines are sharp.",
              "basic", ["inktank", "inkjet"]),
            s("Encoder strip",
              "A dirty or damaged encoder strip makes the carriage lose its position.",
              "Inspect the thin clear strip along the carriage path for ink smears or scratches, following the service procedure.",
              "Clean only with the manufacturer's recommended method. Replace a damaged strip.",
              "Run a test print and check carriage movement and alignment.",
              "intermediate", ["inktank", "inkjet"]),
            s("Toner cartridge and drum unit",
              "A low, leaking or defective toner cartridge or a worn drum causes faded areas, spots or streaks.",
              "Check for end-of-life warnings, print a diagnostic page, and inspect the cartridge and drum for damage. Do not touch the drum surface.",
              "Rock the toner cartridge gently to redistribute toner. Replace the cartridge or drum if defective.",
              "Print a diagnostic page and check that the defects are gone.",
              "basic", ["laser"]),
            s("Fuser assembly",
              "A failing fuser cannot bond toner to paper, so prints smear or rub off.",
              "Check if toner smudges when rubbed. Inspect the fuser per the service manual only after it cools.",
              "Replace the defective fuser with the correct part. Let it cool before servicing.",
              "Print a test page and check toner adhesion.",
              "technician", ["laser"]),
            s("Ribbon",
              "A dry, worn or badly seated ribbon gives faint or uneven printing.",
              "Check the ribbon is seated, turns freely and is not frayed. Faint print that improves when you advance the ribbon points to wear.",
              "Replace the ribbon cartridge with the correct model.",
              "Run the self-test and compare darkness across the line.",
              "basic", ["dot"]),
            s("Printhead pins and platen gap",
              "Broken or stuck pins leave dots missing. A wrong platen gap lever setting makes print light or smeared.",
              "Run the self-test and look for horizontal gaps. Check the paper thickness lever setting.",
              "Set the gap lever correctly. Have a worn printhead replaced.",
              "Run the self-test and check all dots print.",
              "intermediate", ["dot"])
        ]
    },
    {
        id: "lines", icon: "📑", title: "Lines on Printed Paper", description: "Horizontal or vertical lines or streaks.",
        steps: [
            s("Clogged nozzles",
              "Blocked nozzles create thin horizontal white lines or color banding.",
              "Print a nozzle check pattern.",
              "Run the manufacturer's cleaning procedure. If cleaning fails, arrange head servicing.",
              "Print another nozzle check and compare.",
              "basic", ["inktank", "inkjet"]),
            s("Scanner glass (copies only)",
              "If lines appear only on copies, the scanner glass or the ADF strip is dirty or scratched, not the print engine.",
              "Print a test page directly from the computer. If it is clean, the problem is in the scanner.",
              "Clean the glass with a soft lint-free cloth and a little glass cleaner applied to the cloth, not the glass.",
              "Make another copy and check.",
              "basic", ["inktank", "inkjet", "laser"]),
            s("Encoder strip",
              "A dirty or damaged strip makes the head print out of position, causing banding.",
              "Inspect the strip following the model's service procedure.",
              "Clean using the approved method or replace the damaged strip.",
              "Print a test page and check alignment.",
              "intermediate", ["inktank", "inkjet"]),
            s("Toner cartridge",
              "A leaking or damaged cartridge, or a damaged cleaning blade, makes vertical streaks.",
              "Remove the cartridge, inspect it, and print a diagnostic page.",
              "Replace the cartridge with the correct one.",
              "Print another page and check that the lines are gone.",
              "basic", ["laser"]),
            s("Drum unit",
              "A scratched, dirty or worn drum prints repeating marks or lines at regular distances.",
              "Measure the distance between repeating marks against the manufacturer's defect ruler, if available. Do not touch the drum surface.",
              "Replace the drum unit if damaged. Clean only where the manufacturer allows.",
              "Print a test page and inspect the output.",
              "intermediate", ["laser"]),
            s("Ribbon and printhead pins",
              "A worn ribbon or broken printhead pins leave horizontal gaps.",
              "Run the self-test and look at where lines or gaps appear.",
              "Replace the ribbon first. If gaps remain, have the printhead replaced.",
              "Run the self-test again.",
              "intermediate", ["dot"]),
            s("Platen gap and paper thickness setting",
              "If the gap lever is set too wide or too narrow, dot matrix prints show light horizontal lines or smearing.",
              "Check the paper thickness lever and compare it with the paper you use.",
              "Set the lever to the correct position for the paper thickness.",
              "Run the self-test and check that the lines are gone.",
              "basic", ["dot"]),
            s("Printhead or imaging assembly",
              "A damaged head, laser scanner unit or imaging part can cause persistent defects.",
              "Compare diagnostic patterns and inspect the assembly following the service manual.",
              "Have the assembly serviced or replaced with the correct part by a technician.",
              "Run the manufacturer's quality and alignment tests.",
              "technician")
        ]
    },
    {
        id: "offline", icon: "🔌", title: "Printer Offline / Not Detected", description: "Computer cannot communicate with printer.",
        steps: [
            s("USB cable and port",
              "Loose, damaged or wrong cable, or a dead port.",
              "Inspect both ends. Try another cable and a different port directly on the computer, not a hub.",
              "Reconnect or replace the cable.",
              "Check whether the computer detects the printer."),
            s("Wi-Fi connection",
              "The printer is disconnected from the wireless network, or the computer is on a different network.",
              "Print a network status page from the printer and confirm both devices are on the same network.",
              "Reconnect the printer using the manufacturer's setup procedure.",
              "Send a wireless test print."),
            s("Print queue and offline setting",
              "Stuck jobs or a paused queue block new documents. The printer may also be set to 'Use Printer Offline'.",
              "Open the printer queue on the computer and look for stuck jobs or an offline status.",
              "Cancel stuck jobs, resume the printer and untick 'Use Printer Offline'. Restart the print spooler service if jobs will not clear.",
              "Send a new test document."),
            s("Printer driver",
              "An outdated, corrupted or wrong driver stops communication.",
              "Compare the installed driver with your exact printer model and operating system.",
              "Uninstall the old printer and install the correct driver from the manufacturer's official support site.",
              "Print a test page."),
            s("IP address or printer port",
              "The printer's IP address changed or the computer uses the wrong port.",
              "Compare the printer's current IP with the port configured on the computer.",
              "Correct the port or reserve a fixed IP address for the printer in your router.",
              "Test the connection and send a test print.",
              "intermediate")
        ]
    },
    {
        id: "noise", icon: "🔊", title: "Unusual Noise", description: "Grinding, clicking or abnormal sounds.",
        steps: [
            s("Foreign objects",
              "Paper clips, torn paper or other objects are stuck inside.",
              "Turn off and unplug. Inspect accessible areas with a flashlight.",
              "Carefully remove visible objects without damaging rollers, cables or sensors.",
              "Close everything and check that the noise has gone."),
            s("Normal operating noise",
              "Dot matrix printers are loud by design. Only unusual changes in sound indicate a fault.",
              "Compare the sound with how it normally sounded. Check the ribbon, paper thickness lever and printhead gap.",
              "Set the gap lever correctly and replace a worn ribbon.",
              "Run the self-test and listen for abnormal sounds.",
              "basic", ["dot"]),
            s("Pickup roller",
              "A worn or displaced roller slips and clicks.",
              "Inspect the accessible roller for damage or wrong position.",
              "Clean or replace the roller.",
              "Run several paper feed tests.",
              "intermediate"),
            s("Toner cartridge and drum",
              "A badly seated or worn cartridge or drum gear makes grinding noises.",
              "Remove and reinsert the cartridge and drum. Listen again.",
              "Replace the cartridge or drum unit if it still grinds.",
              "Print several pages and listen.",
              "basic", ["laser"]),
            s("Gear assembly",
              "Broken teeth or worn gears cause grinding and clicking.",
              "Inspect the gears with the printer unplugged, following the service manual.",
              "Replace damaged gears and restore the documented gear alignment. Do not force the mechanism.",
              "Run the manufacturer's mechanical test.",
              "intermediate"),
            s("Carriage belt and guide rail",
              "A loose, worn or dirty belt or rail makes grinding or rattling during head movement.",
              "Inspect the belt and the rail for damage or dry spots.",
              "Replace a damaged belt. Lubricate only with the grease the manufacturer specifies.",
              "Check that the carriage moves smoothly.",
              "intermediate", ["inktank", "inkjet", "dot"]),
            s("Motor assembly",
              "A failing motor or blocked drive makes whining or grinding.",
              "Note when the noise happens (feeding, head moving, cleaning) to find the motor involved.",
              "Remove documented obstructions or replace the faulty motor or drive.",
              "Run startup and print tests.",
              "technician")
        ]
    },
    {
        id: "error", icon: "🚨", title: "Error Lights / Messages", description: "Blinking lights or a 'service required' message.",
        steps: [
            s("Read the light pattern or message",
              "Blinking lights and codes tell you what the printer thinks is wrong.",
              "Note the pattern or code and look it up in the manual or the manufacturer's support site for your exact model.",
              "Follow the manufacturer's remedy for that code.",
              "The light returns to steady and the printer says Ready."),
            s("Power reset",
              "A temporary firmware lock-up can raise false errors.",
              "Turn the printer off, unplug it for one minute, then plug it in and turn it on.",
              "If the error returns after the reset, continue to the next steps.",
              "The printer starts and shows no error."),
            s("Cartridge not recognized",
              "A cartridge is not seated, has dirty contacts or is not compatible.",
              "Remove the cartridges and look at the contacts.",
              "Reinsert cartridges firmly. Wipe the contacts gently with a dry lint-free cloth. Use compatible cartridges.",
              "The error disappears and the ink status shows normally.",
              "basic", ["inkjet"]),
            s("Toner or drum end-of-life message",
              "The page counter says the toner or drum should be replaced.",
              "Check the supplies status page and print quality.",
              "Replace the consumable. Reset the counter using the method in the manual if required.",
              "The message clears after reset.",
              "basic", ["laser"]),
            s("Carriage jam or carriage will not move",
              "The head is blocked by paper, packing material or a cable.",
              "Turn off, unplug and look inside for anything blocking the carriage.",
              "Remove the obstruction. Never force the carriage fast, move it slowly by hand.",
              "Turn on and watch the carriage initialize.",
              "intermediate", ["inktank", "inkjet", "dot"]),
            s("Waste ink pad full ('service required')",
              "Cleaning cycles send waste ink to absorbent pads. When the counter says they are full, the printer stops printing to prevent overflow.",
              "The error normally says a service part is at the end of its life. Check the printer's maintenance information.",
              "Have the waste ink pads replaced or cleaned and the counter reset by authorized service. Do not ignore it, ink can leak.",
              "After service, the error clears and the printer prints normally.",
              "technician", ["inktank", "inkjet"])
        ]
    }
];

/* ---------------------- PROJECTOR ---------------------- */

PROBLEMS.Projector = [
    {
        id: "power", icon: "⚡", title: "Projector Won't Turn On", description: "No power light or it won't start.",
        steps: [
            s("Electrical outlet",
              "The outlet, extension cord or surge strip has no power.",
              "Test the same outlet with a lamp or charger. Plug the projector directly into a different wall outlet.",
              "Use an outlet confirmed to work. Check the breaker if the outlet is dead.",
              "Plug in the projector and check that the power or standby light turns on."),
            s("Power cord",
              "The cord may be damaged, loose in the projector inlet or broken inside.",
              "Inspect the plug and inlet for burns, cuts or looseness. Swap with a known-good cord of the same type.",
              "Replace the cord with the correct rated one. Never repair a mains cord with tape.",
              "Reconnect and check the standby light."),
            s("Indicator lights and cool-down",
              "The projector may refuse to start during cool-down, or a lamp or temperature warning light blocks startup.",
              "Wait for the fan to stop. Note which lights (power, lamp, temp) are on, flashing or red and compare with the manual.",
              "Wait 5 to 10 minutes if it just shut down. Follow the manual's remedy for the warning pattern.",
              "The power light is steady and the projector responds to the power button."),
            s("Lamp cover and filter cover",
              "Many projectors will not start unless the lamp cover is closed and locked. A displaced cover opens a safety switch.",
              "Turn off, unplug and let the lamp cool. Check that the lamp cover and filter cover are correctly seated and screwed in.",
              "Close and screw the covers properly.",
              "Power on and check that the lamp lights.",
              "intermediate", ["lamp"]),
            s("Lamp",
              "A burnt-out lamp or a lamp near the end of its life fails to light, usually after a warning light or click.",
              "Check the lamp hours in the menu (if it still opens) and the lamp warning light. Inspect the lamp only after it has cooled completely.",
              "Replace with the correct lamp module. Reset the lamp timer in the menu. Handle the lamp by its housing only. Lamps contain mercury, so dispose of them properly.",
              "Power on. The lamp should light within a few seconds.",
              "intermediate", ["lamp"]),
            s("Power supply board",
              "The power supply may have failed components, a blown fuse or no standby output.",
              "Unplug first. A qualified technician checks for damaged parts and measures the standby voltage using the service manual.",
              "Repair or replace the power supply with the correct part. Never bypass fuses.",
              "Test startup and monitor for unusual heat or smell.",
              "technician"),
            s("Lamp ballast / driver",
              "The ballast supplies high voltage to start the lamp. If it fails, the projector powers on but the lamp stays off.",
              "A technician checks the ballast with a good lamp. The ballast holds dangerous voltage, so it should not be handled by unqualified people.",
              "Replace the ballast with the correct part.",
              "Power on and confirm the lamp ignites.",
              "technician", ["lamp"]),
            s("LED light engine and driver",
              "An LED projector has no lamp, so a failed LED driver or light engine prevents light output.",
              "A technician checks the driver board and the LED module.",
              "Replace the faulty driver or light engine.",
              "Power on and confirm the image appears.",
              "technician", ["led"]),
            s("Mainboard",
              "The main board may have failed.",
              "Only after the supply, ballast and lamp or LED are confirmed good, a technician diagnoses the board.",
              "Repair or replace the mainboard with the correct board.",
              "Test startup, input selection and image.",
              "technician")
        ]
    },
    {
        id: "noimage", icon: "🖥️", title: "No Image / No Signal", description: "Projector is on but shows nothing or 'No Signal'.",
        steps: [
            s("Source device and cable",
              "A loose or damaged cable, adapter or dead source device.",
              "Reseat both ends of the HDMI or VGA cable. Try a different cable and, if possible, a different source.",
              "Replace the cable or adapter.",
              "The projector shows the source image."),
            s("Input selection",
              "The projector is set to a different input than the one the cable is plugged into.",
              "Press the Source or Input button and select the right input (HDMI 1, HDMI 2, VGA, USB).",
              "Choose the correct input.",
              "The signal is detected and the image shows."),
            s("Computer output settings",
              "The laptop is not sending an image to the second display.",
              "On Windows, press Windows key + P and choose Duplicate or Extend. Check the resolution and refresh rate.",
              "Set the output to Duplicate and lower the resolution if it is too high.",
              "The laptop screen appears on the projector."),
            s("Blank, mute, freeze and lens cap",
              "The A/V Mute, Blank or Freeze function is on, or the lens cap or shutter is closed.",
              "Check for the lens cap, an A/V Mute button state, and Freeze.",
              "Remove the cap and turn off Mute, Blank or Freeze.",
              "The image returns."),
            s("Internal test pattern or menu",
              "If the menu appears but no source image does, the projector's light and optics are working and the fault is in the input chain.",
              "Open the projector menu or display the built-in test pattern.",
              "If the menu is also not visible, see 'Dim, Dark or Discolored Image'.",
              "Menu or test pattern is visible."),
            s("Input board or HDMI port",
              "A damaged HDMI or VGA port or input board does not pass the signal.",
              "Test every input with a different known-good source. A technician checks the port and board.",
              "Replace the port or the input board.",
              "All inputs work with the test source.",
              "technician")
        ]
    },
    {
        id: "overheat", icon: "🌡️", title: "Overheating / Temperature Warning", description: "Temp light is on or projector shuts off.",
        steps: [
            s("Ventilation and environment",
              "Blocked vents, tight spaces or a hot room let the projector overheat.",
              "Check that vents are clear on all sides and the room is not too hot.",
              "Keep at least the manufacturer's recommended space around vents. Avoid placing it near heat sources.",
              "The temp light stays off during use."),
            s("Air filter",
              "A dust-clogged filter restricts airflow.",
              "Turn off, unplug and cool. Remove the filter cover and check the filter for dust.",
              "Clean the filter with a soft brush or low-pressure vacuum. Replace it if damaged or torn.",
              "Run the projector for 30 minutes and monitor the warning light.",
              "intermediate"),
            s("Cooling fans",
              "A slow or stopped fan, often from dust, does not cool the lamp or light engine.",
              "With the projector on, listen for fans. A technician can open it and check the fans.",
              "Clean or replace the fan.",
              "Fans spin and the warning light stays off.",
              "technician"),
            s("Lamp age",
              "An old lamp runs hotter and can cause thermal shutdown.",
              "Check the lamp hours in the menu against the lamp rating.",
              "Replace an old lamp and reset the timer.",
              "The projector runs without shutting off.",
              "intermediate", ["lamp"]),
            s("Thermal sensor and mainboard",
              "A faulty sensor reports overheating when it is not.",
              "A technician checks the thermal sensor and its connections.",
              "Replace the faulty sensor or board.",
              "The projector runs normally.",
              "technician")
        ]
    },
    {
        id: "dim", icon: "🌗", title: "Dim, Dark or Discolored Image", description: "Image is faint, yellow, pink or has spots.",
        steps: [
            s("Brightness, Eco mode and picture settings",
              "Eco or low-power lamp mode and wrong picture settings dim the image.",
              "Check the lamp mode (Normal / Eco), brightness, contrast and picture preset.",
              "Use Normal lamp mode and a suitable preset. Reset picture settings to default.",
              "Image brightness improves."),
            s("Room light and screen",
              "Strong room light or a dirty or non-reflective screen makes an image look washed out.",
              "Dim the room and test on a white wall or a clean screen.",
              "Reduce ambient light. Clean or change the screen surface.",
              "Image contrast improves."),
            s("Lens",
              "A dusty or smudged lens makes the image dull or spotted.",
              "Turn off and let the projector cool. Inspect the lens.",
              "Clean the lens with a blower and a lens cloth. Do not use paper towels or harsh chemicals.",
              "Project the image and check for spots.",
              "basic"),
            s("Air filter",
              "A blocked filter makes the lamp run hot and reduces brightness.",
              "Check and clean the filter.",
              "Clean or replace the filter.",
              "Check brightness after running.",
              "intermediate"),
            s("Lamp life",
              "Lamp brightness drops over time. A lamp at the end of its life gives a dim or yellowish image.",
              "Check the lamp hours in the menu.",
              "Replace the lamp and reset the lamp timer.",
              "The image is bright and the color is correct.",
              "intermediate", ["lamp"]),
            s("LED degradation",
              "LED light sources dim slowly with use.",
              "Check usage hours. A technician can confirm the light engine output.",
              "Replace the LED module if it is out of specification.",
              "Brightness returns.",
              "technician", ["led"]),
            s("Dust or damage inside the optics",
              "Dust on the LCD panels, DLP chip or color wheel, or a damaged component, produces spots, color casts or shadows.",
              "These parts are inside the sealed optical engine. A technician inspects them.",
              "Have the optical engine cleaned or the faulty part replaced. Do not open the optical engine yourself, because you can leave dust or fingerprints inside.",
              "The image is clean and even.",
              "technician")
        ]
    },
    {
        id: "noise", icon: "🔊", title: "Loud Fan or Strange Noise", description: "Loud fan, buzzing, rattling or clicking.",
        steps: [
            s("Vents and filter",
              "Dust and blocked airflow make the fans run at high speed.",
              "Check that vents are clear and the filter is clean.",
              "Clean the filter and vents.",
              "Fan noise drops to normal.",
              "basic"),
            s("Eco mode and room temperature",
              "A hot room or Normal lamp mode makes the fan louder.",
              "Try Eco mode and a cooler position.",
              "Use Eco mode when brightness is not critical.",
              "Noise level drops."),
            s("Cooling fan",
              "A worn or dusty fan bearing makes rattling or grinding.",
              "A technician checks fans for dust and bearing wear.",
              "Clean or replace the fan.",
              "The fan runs quietly.",
              "technician"),
            s("Color wheel (DLP models)",
              "A failing color wheel makes a loud whirring, rattling or clicking noise, and rainbow flashes in the image.",
              "Listen for a rhythmic whirring that matches startup, or a rainbow effect.",
              "Have the color wheel replaced by a technician.",
              "The noise and flashes disappear.",
              "technician", ["lamp"]),
            s("Lamp or ballast buzz",
              "An aging lamp or ballast can hum or buzz.",
              "Check if the noise changes with lamp mode.",
              "Replace the lamp. If the noise stays, a technician checks the ballast.",
              "Buzz is gone.",
              "technician", ["lamp"])
        ]
    },
    {
        id: "shutdown", icon: "⏻", title: "Shuts Off by Itself", description: "Projector turns off after a few minutes.",
        steps: [
            s("Overheating",
              "Thermal protection turns off the projector when it gets too hot.",
              "Check the vents, filter and temp light.",
              "Clear the vents and clean the filter.",
              "The projector runs for at least an hour.",
              "basic"),
            s("Sleep or auto power off settings",
              "The projector may have an auto power-off feature that turns off with no signal.",
              "Check the menu for Auto Power Off, Sleep Timer or Eco settings.",
              "Turn off or lengthen the timer.",
              "The projector stays on."),
            s("Lamp end of life or lamp failure",
              "The lamp fails or exceeds its life and the projector turns off to protect itself.",
              "Check the lamp hours and the lamp indicator.",
              "Replace the lamp and reset the timer.",
              "It runs without shutting down.",
              "intermediate", ["lamp"]),
            s("Power supply or mainboard",
              "Unstable power from a failing supply causes random shut-offs.",
              "A technician checks the supply under load.",
              "Replace the faulty part.",
              "The projector runs stably.",
              "technician")
        ]
    }
];

/* ---------------------- SCANNER ---------------------- */

PROBLEMS.Scanner = [
    {
        id: "power", icon: "⚡", title: "Scanner Won't Turn On", description: "No light and no response.",
        steps: [
            s("Power source: outlet or USB port",
              "Some flatbeds are powered through USB. Others use an AC adapter. A dead outlet or USB port supplies no power.",
              "Plug the AC adapter into a different outlet. For USB-powered scanners, try another USB port directly on the computer, without a hub.",
              "Use a confirmed working outlet or a powered port.",
              "The scanner light turns on."),
            s("Adapter and cable",
              "A damaged adapter or USB cable.",
              "Inspect for damage. Try a known-good USB cable (a short one, ideally) or the correct adapter.",
              "Replace the cable or adapter with the correct type.",
              "The scanner powers on."),
            s("Power button",
              "A stuck or faulty button.",
              "Press and listen for a click. Check if the button is physically stuck.",
              "Replace the switch or the panel if faulty.",
              "The scanner powers on.",
              "intermediate"),
            s("Power board or DC jack",
              "The board or DC jack is damaged.",
              "A technician inspects the board for burn marks and checks the jack.",
              "Replace the board or jack.",
              "Power on and scan.",
              "technician"),
            s("Mainboard",
              "The main board has failed.",
              "After checking all above, a technician diagnoses the board.",
              "Repair or replace the main board.",
              "Test scan.",
              "technician")
        ]
    },
    {
        id: "detect", icon: "🔌", title: "Not Detected by Computer", description: "Scanner is on but the computer can't find it.",
        steps: [
            s("USB cable and port",
              "Loose or faulty cable or port.",
              "Reseat the cable. Try another cable and another port.",
              "Replace the cable.",
              "The computer plays the connect sound or shows the scanner."),
            s("Connect directly, without a hub",
              "Unpowered hubs and extensions cannot always supply enough power.",
              "Plug directly into the computer.",
              "Avoid hubs and long extension cables.",
              "The computer detects the scanner."),
            s("Scanner software and driver",
              "The correct driver or scan software is missing or damaged.",
              "Check Device Manager for unknown devices or errors.",
              "Uninstall and reinstall the scanner software from the manufacturer's official support page.",
              "Open the scan software and run a test scan."),
            s("Windows Image Acquisition service",
              "Windows uses the Windows Image Acquisition (WIA) service for many scanners. If it is stopped, scanning fails.",
              "Press Windows key + R, type services.msc, and look for Windows Image Acquisition (WIA).",
              "Set it to Automatic and click Start.",
              "Try a test scan.",
              "intermediate"),
            s("Test on another computer",
              "This separates a computer problem from a scanner problem.",
              "Connect the scanner to a different computer with the driver installed.",
              "If it works there, repair the first computer's drivers or ports.",
              "Scanner works on the other computer."),
            s("Scanner USB connector or board",
              "The USB socket or board is damaged.",
              "A technician checks the connector.",
              "Replace the socket or board.",
              "Computer detects the scanner.",
              "technician")
        ]
    },
    {
        id: "lines", icon: "📑", title: "Lines or Streaks on Scans", description: "Vertical lines or dirty marks on every scan.",
        steps: [
            s("Scanner glass",
              "Dust, smudges or scratches on the glass appear as lines or marks on every scan.",
              "Turn off and unplug. Look at the glass in good light.",
              "Wipe with a soft lint-free cloth and glass cleaner sprayed on the cloth, not on the scanner.",
              "Scan a blank page and check for lines."),
            s("ADF glass strip and rollers",
              "On document feeders, a thin glass strip is used for scanning. Dirt or a scratch on it causes a vertical line.",
              "Inspect the narrow glass strip and white reference strip.",
              "Clean the strip and rollers following the manufacturer's method. Do not use abrasive materials.",
              "Scan a blank page.",
              "basic", ["adf"]),
            s("Calibration",
              "Calibration helps the scanner compensate for small changes in the sensor.",
              "Look in the scan utility for a Calibrate option.",
              "Run the calibration procedure using the supplied sheet if required.",
              "Scan a blank page again.",
              "basic"),
            s("Scan module (CIS or CCD)",
              "Dirt inside the module, aging of the sensor or its lamp gives lines that cleaning the glass does not fix.",
              "A technician opens the scanner and inspects the module and its glass.",
              "Clean or replace the scan module.",
              "Scan a test page.",
              "technician"),
            s("Ribbon cable",
              "A loose or damaged cable gives banding or color lines.",
              "Check that the flat cable is seated at both ends.",
              "Reseat or replace the cable.",
              "Scan a test page.",
              "technician")
        ]
    },
    {
        id: "quality", icon: "🎨", title: "Poor Scan Quality", description: "Faded, blurry, crooked or wrong colors.",
        steps: [
            s("Scan settings",
              "Low resolution, wrong color mode or aggressive auto corrections reduce quality.",
              "Check DPI (300 for documents, 600 or more for photos), color mode and auto-correction options.",
              "Use suitable settings and turn off heavy automatic corrections.",
              "Rescan and compare."),
            s("Original and positioning",
              "Dusty, creased or crooked originals scan poorly.",
              "Clean the original, flatten it and align it to the corner mark.",
              "Reposition the original and close the lid gently.",
              "Scan again."),
            s("Glass and calibration",
              "A dirty glass or an outdated calibration lowers quality.",
              "Look at the glass and calibrate if the scan software offers it.",
              "Clean the glass and run the calibration.",
              "Compare a test scan."),
            s("Driver and software",
              "An old or generic driver causes wrong colors or reduced options.",
              "Compare the installed version with the manufacturer's latest.",
              "Install the latest official driver and scan software.",
              "Scan again."),
            s("Light source aging",
              "The scan lamp or LED can weaken, causing dark or color-cast scans.",
              "A technician checks light output.",
              "Replace the lamp or the module.",
              "Scan a test page.",
              "technician")
        ]
    },
    {
        id: "feed", icon: "📄", title: "Document Feeder Jams or Won't Feed", description: "Paper jams, double-feeds or no feed in the ADF.",
        only: ["adf"],
        steps: [
            s("Paper loading and paper type",
              "Overloaded, curled, stapled or unsupported paper jams the feeder.",
              "Check the sheet count, remove staples and paper clips, and match the scanner's paper size and weight limits.",
              "Load fewer sheets, flatten the stack and adjust the guides.",
              "Feed a small stack."),
            s("Dirty rollers",
              "Paper dust and toner on the rollers reduce grip.",
              "Look at the rollers when the cover is open.",
              "Clean the rollers with a lint-free cloth lightly moistened as the manual describes.",
              "Feed several pages."),
            s("Pick roller and separation pad",
              "Worn rollers pad cause no-feed or double-feed.",
              "Check the roller counter in the utility and inspect the wear.",
              "Replace the roller kit. Reset the roller counter in the utility if your model has one.",
              "Feed 20 pages with no problems.",
              "intermediate"),
            s("Paper sensors",
              "Dirty or faulty sensors report a paper jam or fail to detect paper.",
              "Check for dust on the sensors.",
              "Clean the sensors. Replace if faulty.",
              "The scanner detects paper.",
              "intermediate"),
            s("Feed motor and gears",
              "A broken gear or motor stops the rollers.",
              "A technician inspects the drive.",
              "Replace the worn or broken parts.",
              "The rollers move and paper feeds.",
              "technician")
        ]
    },
    {
        id: "noise", icon: "🔊", title: "Carriage Won't Move / Noise", description: "Grinding, clicking or the scan head is stuck.",
        steps: [
            s("Foreign objects and paper debris",
              "Staples, paper clips, torn paper or dust inside the feeder or under the glass can cause grinding and block movement.",
              "Turn off and unplug. Open the cover or lid and look along the paper path or under the glass with a flashlight.",
              "Remove visible objects and paper scraps without forcing any part.",
              "Close everything and check that the noise has gone.",
              "basic"),
            s("Transport (carriage) lock",
              "Many flatbed scanners have a lock that holds the scan head during shipping. A locked head will not move and may make a noise or error.",
              "Look for a lock switch or screw on the scanner, usually near the bottom or side.",
              "Slide the lock to Unlocked before powering on.",
              "The head moves smoothly during a scan.",
              "basic", ["flatbed"]),
            s("Obstruction in the track",
              "Debris, a loose object or a displaced part blocks the head.",
              "Turn off and unplug. Move the head gently by hand if it is not locked. Look under the glass for objects.",
              "Remove the obstruction.",
              "The head slides smoothly.",
              "intermediate", ["flatbed"]),
            s("Drive belt and gears",
              "A loose, slipped or broken belt or a damaged gear makes grinding or no movement.",
              "A technician inspects the belt and gears.",
              "Re-seat or replace the belt, or replace the gears.",
              "Run a full scan.",
              "intermediate", ["flatbed"]),
            s("Feeder rollers and motor",
              "A grinding sound while feeding comes from worn rollers or the motor.",
              "Listen for when the sound appears.",
              "Replace the roller kit or the failed motor.",
              "Feed several pages.",
              "intermediate", ["adf"]),
            s("Motor",
              "A failed motor cannot move the head or rollers.",
              "A technician tests the motor.",
              "Replace the motor.",
              "Run a scan.",
              "technician")
        ]
    }
];

/* ---------------------- LAPTOP ---------------------- */

PROBLEMS.Laptop = [
    {
        id: "power", icon: "⚡", title: "Laptop Won't Turn On", description: "No lights, no fan, no screen.",
        steps: [
            s("Electrical outlet and power strip",
              "The outlet or the power strip is dead.",
              "Plug a lamp or phone charger into the same outlet, and try another outlet.",
              "Use a working outlet, directly in the wall.",
              "The charger light or the laptop charging light turns on."),
            s("AC adapter and charging cable",
              "The adapter may have failed or is the wrong wattage, or the cable is damaged near the plug.",
              "Check the adapter's LED, look for bent or burnt pins and cable damage near the plug, and compare the adapter's rating to the original.",
              "Replace with an adapter of the right voltage and equal or greater wattage.",
              "The laptop shows the charging light."),
            s("Charging port",
              "A loose or damaged DC jack or USB-C port breaks the connection.",
              "Wiggle the plug gently. If power comes and goes, the port may be loose.",
              "Have the port soldered or replaced.",
              "The connection is stable.",
              "intermediate"),
            s("Battery and power reset",
              "A drained or frozen battery controller can stop the laptop starting.",
              "Unplug everything. If the battery is removable, take it out. Hold the power button for 30 seconds. Many Lenovo IdeaPads have a small emergency reset hole, and many ThinkPads have a reset hole or a BIOS option for the built-in battery.",
              "Reconnect the adapter only (no battery) and try to power on. Then reinstall the battery.",
              "The laptop powers on."),
            s("Remove external devices and test",
              "A faulty USB device, dock or SD card can stop startup.",
              "Remove all external devices and try to boot with only the charger.",
              "Reconnect devices one at a time.",
              "The laptop boots normally."),
            s("RAM and storage reseat",
              "Loose memory or a failed drive prevents startup. The laptop may turn on with fans but no display or beeps.",
              "Open the bottom cover with the battery disconnected, and check the RAM and the SSD.",
              "Reseat the RAM modules (one at a time) and the SSD.",
              "The laptop shows the logo.",
              "intermediate"),
            s("Power button board and cable",
              "The power button or its cable is broken.",
              "Check the button feel. Check the flat cable for damage.",
              "Reseat or replace the board or cable.",
              "The laptop responds to the button.",
              "intermediate"),
            s("Mainboard",
              "A short circuit or failed power circuit on the board.",
              "A technician measures the board's power rails.",
              "Repair or replace the mainboard.",
              "The laptop boots.",
              "technician")
        ]
    },
    {
        id: "display", icon: "🖥️", title: "No Display / Black Screen", description: "Laptop powers on but the screen stays black.",
        steps: [
            s("Brightness and sleep",
              "Brightness is at minimum, or the laptop is asleep.",
              "Press the brightness keys and any key or the power button once.",
              "Increase brightness and wake the laptop.",
              "The display shows."),
            s("External monitor test",
              "This shows whether the problem is the screen or the graphics.",
              "Connect an external monitor with HDMI and press Windows key + P, or the display key.",
              "If the external monitor works, the problem is the laptop screen, its cable or the backlight.",
              "The external monitor shows the desktop."),
            s("RAM reseat",
              "Loose RAM causes a black screen with fans running.",
              "Disconnect the battery, open the bottom cover and reseat the RAM.",
              "Reseat or try one module at a time.",
              "The logo appears.",
              "intermediate"),
            s("Display cable",
              "A loose or damaged cable between the board and the screen causes a black or flickering screen.",
              "Check the cable connection at the board and the hinge.",
              "Reseat or replace the cable.",
              "The picture returns.",
              "intermediate"),
            s("Backlight or panel",
              "If you can see a very faint image under a flashlight, the backlight has failed. A cracked panel shows lines or black patches.",
              "Shine a flashlight at the screen at an angle.",
              "Replace the panel or the backlight part.",
              "The display is bright.",
              "technician"),
            s("Graphics or mainboard",
              "The graphics chip or the board has failed.",
              "A technician diagnoses the board.",
              "Repair or replace the board.",
              "The display works.",
              "technician")
        ]
    },
    {
        id: "overheat", icon: "🌡️", title: "Overheating / Loud Fan", description: "Hot, throttling, or fan always at maximum.",
        steps: [
            s("Vents and surface",
              "Blocked vents on a bed or lap cause heat.",
              "Check that the vents are clear. Use the laptop on a hard, flat surface.",
              "Use a cooling pad if possible.",
              "Temperatures drop."),
            s("Power plan and background apps",
              "Heavy background tasks keep the processor at maximum.",
              "Open Task Manager and check which apps use the most CPU.",
              "Close or uninstall heavy apps. Use a Balanced power plan.",
              "CPU use and fan noise decrease."),
            s("Dust in the fan and heatsink",
              "Dust blocks the heatsink fins.",
              "Power off and unplug. Disconnect the battery and open the bottom cover.",
              "Clean the fan and fins with a soft brush and compressed air, holding the fan blades still.",
              "The laptop runs cooler and quieter.",
              "intermediate"),
            s("Fan",
              "A worn fan runs slowly or rattles.",
              "Check the fan spin and noise.",
              "Replace the fan.",
              "The fan is quiet and effective.",
              "intermediate"),
            s("Thermal paste and heatsink contact",
              "Dried thermal paste reduces heat transfer.",
              "If dust is not the problem and temperatures are still high, the paste may be old.",
              "Clean the old paste and apply new thin paste. Tighten the heatsink screws in the numbered order.",
              "Check the temperatures under load.",
              "technician", ["laptop", "thinkpad", "gaming"])
        ]
    },
    {
        id: "battery", icon: "🔋", title: "Battery Not Charging / Drains Fast", description: "Plugged in, not charging, or lasts minutes.",
        steps: [
            s("Adapter and outlet",
              "A low-wattage or faulty adapter cannot charge while the laptop is in use.",
              "Check the adapter rating and the charging light.",
              "Use the original or equivalent adapter.",
              "The laptop shows charging."),
            s("Battery health report",
              "Over time, the battery loses capacity.",
              "On Windows, open Command Prompt and type: powercfg /batteryreport. Compare the design capacity with the full-charge capacity.",
              "If full-charge capacity is far below design, replace the battery.",
              "You see the capacity figures in the report."),
            s("Drivers, BIOS and power settings",
              "Outdated firmware or a wrong battery threshold can stop charging. Lenovo and Acer apps may limit charging to protect the battery.",
              "Check the manufacturer's power app (Lenovo Vantage or Acer Care Center) and BIOS update.",
              "Update the BIOS, chipset and battery drivers. Turn off the charge limit if you want a full charge.",
              "The battery percentage rises."),
            s("Battery replacement",
              "A worn battery will not hold a charge.",
              "Confirm with the battery report.",
              "Replace the battery with the correct model. Disconnect the old one first and handle it carefully.",
              "The runtime is normal.",
              "intermediate"),
            s("Charging circuit or DC jack",
              "A failed charge controller or jack stops charging.",
              "A technician checks the charging circuit.",
              "Repair or replace the board or jack.",
              "The battery charges.",
              "technician")
        ]
    },
    {
        id: "slow", icon: "🐢", title: "Slow Performance", description: "Laptop is slow, freezes or takes long to start.",
        steps: [
            s("Storage space and startup programs",
              "A nearly full drive and many startup programs slow the system.",
              "Check free space (keep at least 15 percent free) and the Startup tab in Task Manager.",
              "Delete unneeded files. Disable startup apps you do not need.",
              "Startup is faster."),
            s("Malware and updates",
              "Malware or old updates slow the system.",
              "Run a full scan with Windows Security and check Windows Update.",
              "Remove threats and install updates.",
              "Task Manager shows lower usage."),
            s("Thermal throttling",
              "Hot laptops slow down to protect themselves.",
              "Check the CPU temperature and the overheating guide.",
              "Clean the vents and fan.",
              "Performance stays consistent."),
            s("Drive health",
              "A failing drive makes everything slow and freezes the system.",
              "Check the drive health with the manufacturer's tool or the S.M.A.R.T. status.",
              "Back up your data now. Replace the drive if it reports problems. An SSD is a big improvement over a hard drive.",
              "The laptop starts quickly.",
              "intermediate"),
            s("Memory (RAM)",
              "Too little memory makes the system use the slow drive.",
              "In Task Manager, check if memory use is constantly near 100 percent.",
              "Add or upgrade RAM if the model allows it. Check the model's maximum.",
              "Memory use drops.",
              "intermediate"),
            s("Reset or clean reinstall",
              "Persistent software problems.",
              "Back up your files first.",
              "Use Reset this PC or a clean Windows install from official media.",
              "The laptop is fast again.",
              "intermediate")
        ]
    },
    {
        id: "keyboard", icon: "⌨️", title: "Keyboard or Touchpad Not Working", description: "Some or all keys, or the touchpad, don't respond.",
        steps: [
            s("Restart and function keys",
              "A software glitch, Fn Lock, Num Lock or a disabled touchpad.",
              "Restart. Check the Fn Lock and the touchpad key (often F6 or F7 or similar).",
              "Toggle Fn Lock and enable the touchpad.",
              "Keys and touchpad respond."),
            s("Driver and external device test",
              "A driver problem or a faulty device.",
              "Connect an external USB keyboard or mouse. Check Device Manager.",
              "Update or reinstall the keyboard and touchpad drivers.",
              "The devices work."),
            s("Spill or dirt",
              "Liquid or debris under keys causes stuck or dead keys.",
              "Turn off and unplug right away if there was a spill. Look for sticky keys.",
              "Clean around the keys. For liquid damage, have the laptop serviced quickly.",
              "The keys work.",
              "intermediate"),
            s("Keyboard cable",
              "A loose or damaged flat cable stops the whole keyboard or the touchpad.",
              "Open the laptop with the battery disconnected, and check the keyboard and touchpad cables.",
              "Reseat or replace the cable.",
              "The keyboard works.",
              "intermediate"),
            s("Replace the keyboard or touchpad",
              "The part itself has failed.",
              "Confirm using the earlier steps.",
              "Replace with the correct part for your model.",
              "All keys work.",
              "intermediate")
        ]
    },
    {
        id: "wifi", icon: "📶", title: "Wi-Fi Not Working", description: "No Wi-Fi networks, or the connection keeps dropping.",
        steps: [
            s("Airplane mode and Wi-Fi switch",
              "Wi-Fi is off or Airplane mode is on.",
              "Check the keyboard Wi-Fi or Airplane key and the Windows setting.",
              "Turn Wi-Fi on and Airplane mode off.",
              "Networks appear."),
            s("Router and other devices",
              "The problem may be the router.",
              "Test with your phone. Restart the router.",
              "Restart the router and check its settings.",
              "Other devices and the laptop connect."),
            s("Driver and network reset",
              "A corrupted driver or settings.",
              "Check Device Manager for the Wi-Fi adapter.",
              "Update or reinstall the driver. In Windows, use Network reset in Settings.",
              "The Wi-Fi connects."),
            s("Adapter power management",
              "Windows can turn off the Wi-Fi adapter to save power.",
              "In Device Manager, open the adapter's properties and the Power Management tab.",
              "Untick 'Allow the computer to turn off this device to save power'.",
              "The connection stays stable."),
            s("WLAN card reseat",
              "A loose card gives no networks.",
              "Open the laptop with the battery disconnected and check the Wi-Fi card.",
              "Reseat the card and its antenna cables.",
              "The networks appear.",
              "intermediate"),
            s("Antenna cables or WLAN card replacement",
              "A weak signal, or a dead card.",
              "Check the thin antenna cables and the card.",
              "Replace the antenna cables or the card with the correct one.",
              "The signal is strong.",
              "intermediate")
        ]
    }
];

/* ======================================
   DISASSEMBLY / ASSEMBLY / MAINTENANCE
   Procedures per device family.
   Step format: [title, detail, isWarning?, appliesTo?]
   ====================================== */

const PROC = {};

/* ---- Printer: ink tank and cartridge inkjet ---- */
PROC.inktank = {
    tools: ["Phillips #1 and #2 screwdrivers", "Plastic pry tools (spudgers)", "Tweezers", "Labeled screw tray", "Phone camera", "Gloves and paper towels (ink stains)"],
    warnings: [
        "Keep an ink tank printer upright and level. Do not tilt it, turn it on its side or carry it upside down, because ink can flow into parts that should stay dry.",
        "Unplug the printer and let the carriage settle before you open anything."
    ],
    disassembly: [
        ["Prepare a clean, flat workspace", "Cover the table with paper. Ink stains are hard to remove."],
        ["Power off and unplug", "Turn the printer off with its button, wait for the head to return to its home position and park, then unplug the power cord and the USB and network cables."],
        ["Keep it level and close the ink tanks", "Make sure each ink tank cap is fully pressed shut. Do not tilt the printer.", true, ["inktank"]],
        ["Remove cartridges", "Take out the ink cartridges and put them in a sealed bag, upright, if they will be out for a long time.", false, ["inkjet"]],
        ["Remove trays and accessories", "Take out the paper tray, output tray and paper support."],
        ["Photograph everything", "Take photos of cables, connectors and screws before removing anything."],
        ["Lift off the scanner section (all-in-one models)", "Open the scanner lid, remove the screws near the hinges or rear, and lift or slide the scanner section off following your model's service manual. Disconnect its flat cable by flipping the connector latch."],
        ["Remove side and top covers", "Look for screws under the scanner area and along the sides, then release the clips with a plastic tool. Work slowly, because broken clips are the most common damage."],
        ["Locate the main assemblies", "Identify the carriage and printhead, the power supply and mainboard, the paper-feed roller assembly, the waste ink pads under the mechanism, and the control panel board."],
        ["Disconnect cables you need to", "Release flat cables (FFC) by lifting the connector latch. Never pull on the cable itself. Label connectors with tape and a number.", true],
        ["Reach the part you need", "Work only on the assembly related to your problem. Do not wipe the encoder strip with strong solvents, and do not touch the printhead contacts."]
    ],
    assembly: [
        ["Check all parts and screws", "Lay out the parts and screws in the order you removed them."],
        ["Reinstall the internal assemblies", "Follow the reverse of the removal order. Be careful that the encoder strip sits in its guide and not twisted."],
        ["Reconnect cables", "Check the connector orientation. Slide flat cables in straight, then close the latch."],
        ["Check cable routing", "Make sure no cable is pinched or can catch on the moving carriage."],
        ["Refit covers and the scanner section", "Fit the clips first, then the screws. Do not overtighten plastic screw posts."],
        ["Final inspection", "Check for loose screws or parts inside and move the carriage by hand slowly to confirm free movement, if allowed by the manual."],
        ["Test", "Plug in only after the housing is fully closed. Power on, let the printer initialize, print a nozzle check and a test page."]
    ],
    maintenance: [
        ["Print something every few days", "Print a small color test page at least weekly. Nozzles dry out when unused."],
        ["Use correct ink", "Use the ink the manufacturer specifies. Fill each tank with the correct color carefully, and close the caps.", false, ["inktank"]],
        ["Clean the exterior", "Use a soft, dry or slightly damp lint-free cloth. Never spray liquid on the printer."],
        ["Inspect the paper path and rollers", "Remove scraps and dust. Wipe a dirty roller with a lightly damp lint-free cloth if the manual allows."],
        ["Avoid repeated head cleaning", "Cleaning uses ink and fills the waste ink pads. Clean only when a nozzle check shows missing lines."],
        ["Keep it level and shut down properly", "Turn the printer off with its power button so the head parks and caps."],
        ["Record maintenance", "Write down dates, repairs and replaced parts."]
    ]
};
PROC.inkjet = PROC.inktank;

/* ---- Printer: laser ---- */
PROC.laser = {
    tools: ["Phillips #1 and #2 screwdrivers", "Plastic pry tools", "Tweezers", "Lint-free cloth", "Labeled screw tray", "Phone camera", "Paper or a dark bag to cover the drum"],
    warnings: [
        "The fuser gets hot enough to cause burns. Let the printer cool for at least 30 minutes before servicing.",
        "Do not touch the drum surface and keep it out of bright light.",
        "The power supply and high-voltage board are dangerous. Do not touch them.",
        "Do not open the laser scanner unit. It is sealed."
    ],
    disassembly: [
        ["Power off, unplug and let it cool", "Turn the printer off, unplug it and wait at least 30 minutes for the fuser to cool.", true],
        ["Remove the toner cartridge and drum", "Open the front or top cover and take out the toner and drum unit. Keep them in a dark place, covered with paper. Do not touch the green or blue drum surface."],
        ["Remove trays", "Take out the paper tray and the rear or output cover."],
        ["Photograph everything", "Take photos of the cables, connectors and screw positions."],
        ["Remove the side and rear covers", "Remove the screws on the rear and sides, then release the clips with a plastic tool."],
        ["Remove the top cover and control panel", "Lift the top cover carefully and disconnect the control panel cable using the connector latch."],
        ["Identify the assemblies", "Locate the fuser, laser scanner unit (do not open), transfer roller, pickup rollers, gear drive, power supply and high-voltage board, and the mainboard."],
        ["Removing the fuser", "Remove the retaining screws, disconnect the heater and thermistor connectors and lift the fuser out. Only do this when it is cold.", true],
        ["Clean toner spills correctly", "Use a dry lint-free cloth or a toner vacuum. If toner stains skin or clothes, use cold water because hot water sets toner. Do not use a normal household vacuum cleaner.", true],
        ["Reach the part you need", "Avoid touching high-voltage contacts and do not remove what you do not need."]
    ],
    assembly: [
        ["Check parts and screws", "Make sure all parts and screws are accounted for."],
        ["Reinstall the fuser and internal parts", "Reconnect the heater and thermistor connectors securely and fit the fuser fully."],
        ["Reconnect cables", "Check orientation and latch each flat cable."],
        ["Refit the covers", "Fit the clips, then the screws. Make sure no cable is trapped."],
        ["Reinstall the drum and toner", "Insert the drum and toner into the guides and close the cover."],
        ["Final inspection", "Check for loose screws or parts inside."],
        ["Test", "Plug in, turn on, and print a test page and a supplies status page. Check toner adhesion on the paper."]
    ],
    maintenance: [
        ["Clean the exterior", "Use a soft, slightly damp lint-free cloth."],
        ["Clean the paper path", "Remove paper dust from the rollers and the paper path as the manual allows."],
        ["Keep the printer cool and ventilated", "Leave space around the vents."],
        ["Use correct toner", "Use the correct toner and drum for your model. Do not shake a new cartridge hard."],
        ["Replace consumables on time", "Replace the toner, drum and (if required) the fuser or pickup roller kit following the page counters."],
        ["Record maintenance", "Write down dates and replaced parts."]
    ]
};

/* ---- Printer: dot matrix ---- */
PROC.dot = {
    tools: ["Phillips screwdrivers", "Plastic pry tools", "Tweezers", "Soft brush", "Light machine oil (only if the manual allows)", "Phone camera"],
    warnings: [
        "The printhead gets hot after printing. Wait for it to cool before touching it.",
        "Printhead pins are fragile. Do not press or bend them."
    ],
    disassembly: [
        ["Power off, unplug and let the head cool", "Turn the printer off and unplug it. Wait until the printhead is cool.", true],
        ["Remove the paper and ribbon", "Remove paper and the ribbon cartridge. Set the paper thickness lever to its widest position if the manual says so."],
        ["Photograph everything", "Take photos of the carriage, belt, cables and lever positions."],
        ["Remove the access cover and platen knob", "Lift off the top access cover. Remove the platen knob if it blocks the covers."],
        ["Remove the housing screws", "Turn the printer over carefully and remove the housing screws. Lift the top housing and disconnect the panel cable."],
        ["Identify the assemblies", "Locate the carriage and printhead, the carriage belt and motor, the platen, the paper feed motor and gear train, the tractor, the sensors, and the power supply and main board."],
        ["Disconnect the printhead cable", "Release the flat head cable at its connector. Do not pull on the cable.", true],
        ["Reach the part you need", "To replace the printhead, remove the retaining screws or clip and lift it straight off. Replace with the correct model."]
    ],
    assembly: [
        ["Check parts and screws", "Make sure all parts are accounted for."],
        ["Reinstall the printhead and its cable", "Fit the head and connect the head cable firmly."],
        ["Check the carriage belt", "The belt should sit correctly on the pulleys with the right tension."],
        ["Refit the housing", "Reconnect the panel cable, fit the housing and screws."],
        ["Reinstall the platen knob, ribbon and paper", "Fit the ribbon and check it moves freely."],
        ["Set the paper thickness lever", "Set it for the paper you use."],
        ["Test", "Run the built-in self-test and check all pins print."]
    ],
    maintenance: [
        ["Replace the ribbon on time", "A dry ribbon causes faint print and damages the printhead."],
        ["Clean the paper path", "Remove paper dust with a soft brush."],
        ["Check the printhead gap", "Set the thickness lever for the paper you use."],
        ["Lubricate only if the manual allows", "Use only the lubricant the manufacturer specifies on the carriage rod."],
        ["Keep it dust-free", "Cover the printer when not in use."]
    ]
};

/* ---- Projector ---- */
PROC.projector = {
    tools: ["Phillips #1 and #2 screwdrivers", "Plastic pry tools", "Soft brush", "Lens cloth and blower", "Labeled screw tray", "Phone camera"],
    warnings: [
        "The lamp is extremely hot after use. Turn off, let the fan stop, unplug, and wait at least 30 minutes (or the time in the manual) before opening the lamp cover.",
        "Lamps contain mercury and can break. Handle by the housing only, never touch the glass, and dispose of them as the local rules require.",
        "The ballast and power supply hold dangerous voltage. Do not touch them.",
        "Do not open the sealed optical engine. Dust or fingerprints inside cause permanent image faults."
    ],
    disassembly: [
        ["Turn off, unplug and cool", "Turn the projector off, let the fan run until it stops, unplug, and wait at least 30 minutes.", true],
        ["Photograph everything", "Take photos of the cables and screw positions before you start."],
        ["Remove the lamp cover and lamp", "Remove the lamp cover screws, take out the lamp module screws and pull the lamp out by its handle. Do not touch the glass.", true, ["lamp"]],
        ["Remove the filter", "Remove the air filter cover and take out the filter."],
        ["Remove the top case", "Remove the housing screws (some are under rubber feet or labels), then release the clips with a plastic tool and lift the top case."],
        ["Identify the assemblies", "Locate the optical engine (sealed, do not open), power supply, lamp ballast, mainboard, input board, fans, thermal sensors and the infrared receiver."],
        ["Identify the LED light engine", "Locate the LED module, its heatsink and driver board.", false, ["led"]],
        ["Disconnect cables you need to", "Label each connector and photograph it. Lift the latch of flat cables.", true],
        ["Remove fans or boards as needed", "Take out the fans or the board that you need, keeping track of screw lengths."],
        ["Do not open the optical engine", "If the image has dust, spots or color problems inside, send it to a service center.", true]
    ],
    assembly: [
        ["Check parts and screws", "Lay out all screws in the removal order."],
        ["Reinstall fans and boards", "Fit the fan and board in the reverse order and connect their cables."],
        ["Check the cable routing", "Keep cables away from fans and hot parts."],
        ["Refit the top case", "Fit the clips and screws."],
        ["Reinstall the filter and lamp", "Fit the filter. Fit the lamp straight into the connector and tighten its screws. Fit the lamp cover and its screw, as the safety switch needs it.", false, ["lamp"]],
        ["Reinstall the filter", "Fit the filter and its cover.", false, ["led"]],
        ["Reset the lamp timer", "If you installed a new lamp, reset the lamp hour counter in the menu.", false, ["lamp"]],
        ["Test", "Plug in, power on, and check the image, the focus, and the fans. Let it cool properly when you turn it off."]
    ],
    maintenance: [
        ["Clean the air filter regularly", "Clean it every few weeks in dusty rooms or as the manual says."],
        ["Let it cool before unplugging", "Never unplug while the fan is running."],
        ["Keep vents clear", "Leave space on all sides."],
        ["Clean the lens", "Use a blower and a lens cloth only."],
        ["Use Eco mode when possible", "It lowers heat and extends lamp life.", false, ["lamp"]],
        ["Track lamp hours and replace on time", "Replace the lamp near the end of its rated life.", false, ["lamp"]],
        ["Store it in a case", "Keep it away from dust and moisture."]
    ]
};

PROC.lamp = PROC.projector;
PROC.led = PROC.projector;

/* ---- Scanner: flatbed ---- */
PROC.flatbed = {
    tools: ["Small Phillips screwdrivers", "Plastic pry tools", "Lint-free cloth and glass cleaner", "Tweezers", "Phone camera"],
    warnings: [
        "Hold the glass only by its edges and do not drop it.",
        "The scan module and its ribbon cable are fragile. Do not bend the cable."
    ],
    disassembly: [
        ["Unplug the scanner", "Disconnect the USB cable and the power adapter."],
        ["Release the transport lock", "If your model has one, set the lock to unlocked and keep track of its position."],
        ["Remove the lid", "Most lids lift straight up from the hinges. For a scanner with a document feeder (ADF), disconnect its cable first.", false],
        ["Photograph everything", "Take photos of screws and parts."],
        ["Remove the top frame", "Look under rubber feet and labels on the bottom for screws, then release the clips and lift off the top frame."],
        ["Lift out the glass carefully", "Hold the glass by the edges. Note the orientation and where the white reference strip sits.", true],
        ["Identify the assemblies", "Locate the scan module (CIS or CCD with a lamp), the rail, the drive belt, the motor, the ribbon cable, the main board and the power board."],
        ["Disconnect the ribbon cable", "Lift the connector latch and pull the flat cable out straight. Do not pull on the cable itself.", true],
        ["Check the belt and rail", "Note how the belt is routed. Do not stretch it."],
        ["Clean the inside of the glass", "Use a soft lint-free cloth and glass cleaner applied to the cloth, not the glass."],
        ["Remove the ADF unit", "If the scanner has an ADF, disconnect its cable and remove its hinges.", false, ["adf"]]
    ],
    assembly: [
        ["Check the parts", "Account for all screws and parts."],
        ["Reconnect the ribbon cable", "Insert the cable straight and close the latch."],
        ["Refit the belt and module", "Check the belt is on its pulleys."],
        ["Place the glass", "Fit the glass in the original orientation, with the reference strip in the correct place."],
        ["Refit the frame and lid", "Fit the clips and the screws."],
        ["Reconnect the ADF", "Reconnect the ADF cable and fit the unit.", false, ["adf"]],
        ["Set the transport lock to unlocked", "Make sure it is unlocked before powering on."],
        ["Test", "Power on, wait for the head to move, and make a test scan with a blank page."]
    ],
    maintenance: [
        ["Clean the glass", "Wipe with a soft lint-free cloth and glass cleaner sprayed on the cloth."],
        ["Keep the lid closed", "Dust falls on the glass when left open."],
        ["Lock the carriage for transport", "Lock it when you move the scanner, and unlock before use."],
        ["Calibrate", "Run the calibration in the scan software if scans get streaks or color casts."],
        ["Clean and replace the ADF rollers", "Clean the rollers and replace the kit near the end of its life.", false, ["adf"]],
        ["Update the driver", "Install updates from the manufacturer."]
    ]
};

/* ---- Scanner: sheet-fed / ADF ---- */
PROC.adf = {
    tools: ["Small Phillips screwdrivers", "Plastic pry tools", "Lint-free cloth", "Isopropyl-free roller cleaning sheets or the manufacturer's cleaning kit", "Phone camera"],
    warnings: [
        "Use only the cleaning materials the manufacturer recommends on rollers.",
        "Do not touch the glass strip with your fingers."
    ],
    disassembly: [
        ["Unplug the scanner", "Disconnect USB and power and remove paper from the tray."],
        ["Open the ADF cover", "Release the cover lever and open it fully."],
        ["Photograph everything", "Take photos before touching the rollers."],
        ["Remove the pick roller", "Release the roller cover or the clip and slide the roller off its shaft. Note its orientation."],
        ["Remove the separation pad or roller", "Lift or unclip the pad from its holder."],
        ["Remove the top unit if needed", "Remove the screws of the top unit and release the clips carefully. Do not pull on the cables."],
        ["Clean the glass strips and sensors", "Wipe the glass strips with a soft lint-free cloth and clean the sensors with a dry brush."],
        ["Identify the other assemblies", "Locate the scan modules, feed motor, gear train and the main board."],
        ["Reach the part you need", "Work only on the part related to your problem."]
    ],
    assembly: [
        ["Check the parts", "Make sure all parts and screws are present."],
        ["Reinstall the separation pad", "Fit the pad in its holder in the right direction."],
        ["Reinstall the pick roller", "Slide it onto the shaft until it clicks and close its cover."],
        ["Refit the top unit", "Fit the clips and screws."],
        ["Close the ADF cover", "Make sure it clicks shut."],
        ["Reset the roller counter", "After replacing a roller kit, reset the counter in the utility if your model has one."],
        ["Test", "Feed a few pages and check for jams, double feeds and streaks."]
    ],
    maintenance: [
        ["Clean the rollers", "Clean regularly with the manufacturer's cleaning sheet or cloth."],
        ["Clean the glass strips", "Wipe with a soft lint-free cloth."],
        ["Remove staples and clips", "Never scan stapled pages."],
        ["Use supported paper", "Respect the paper weight and size limits."],
        ["Replace the roller kit", "Replace it by the page count in the utility."],
        ["Update the driver", "Install updates from the manufacturer."]
    ]
};

/* ---- Laptops ---- */
function laptopProc(kind) {
    const thinkpad = kind === "thinkpad";
    const gaming = kind === "gaming";
    return {
        tools: ["Small Phillips screwdriver (PH0 or PH1)", "Plastic opening picks and a spudger", "Anti-static wrist strap", "Tweezers", "Magnetic mat or labeled screw tray", "Phone camera"],
        warnings: [
            "Back up your data before you open the laptop.",
            "Disconnect the battery before touching anything inside. Do not puncture or bend a battery.",
            "Touch bare metal or wear an anti-static strap to discharge static before handling boards.",
            "Opening the laptop may affect your warranty. Check first."
        ],
        disassembly: [
            ["Back up and shut down fully", "Save your work, shut down (do not just close the lid) and unplug the charger and all devices."],
            ["Disable the battery (ThinkPad)", "In the BIOS (Config, then Power), choose 'Disable Built-in Battery' before opening, if your model has this option. The setting turns off again when the charger is connected.", true, ["thinkpad"]],
            ["Remove a removable battery", "If the battery is removable, slide it out now.", false, ["laptop", "gaming"]],
            ["Set up your workspace", "Work on a flat, clean, well-lit surface with a mat for screws."],
            ["Remove the bottom screws", "Turn the laptop over and remove all bottom screws. Some are hidden under rubber feet or labels. Note the length of each screw and where it came from."],
            ["Screws on a ThinkPad", "Many ThinkPad bottom covers use captive screws that stay in the cover. Loosen them until they spin freely.", false, ["thinkpad"]],
            ["Pry the bottom cover", "Start at a corner near the hinge, slide a plastic pick between the base and the cover, and work around to release the clips. Do not force it. Check for a missed screw if it does not move."],
            ["Disconnect the internal battery first", "Pull the battery connector straight out of its socket (not by the wires) before touching anything else.", true],
            ["Remove RAM and the SSD", "Spread the RAM clips so the module pops up, then pull it out at an angle. Remove the single screw on the M.2 SSD and slide it out."],
            ["Remove the Wi-Fi card", "Lift the tiny antenna connectors straight up with a plastic tool and remove the screw."],
            ["Remove the fan and heatsink", "Unscrew in reverse of the numbered order, if marked, and unplug the fan cable. Gaming laptops usually have more than one fan and several heat pipes.", false, ["gaming", "laptop", "thinkpad"]],
            ["Disconnect the keyboard and touchpad cables", "Flip up the latch of each flat cable connector, then slide the cable out."],
            ["Disconnect the display cable and hinges", "Peel the tape, unclip the display cable and remove the hinge screws if you need to take off the screen."],
            ["Remove the mainboard last", "Disconnect all cables, remove its screws and lift it out carefully. Remember it is the most delicate part.", true]
        ],
        assembly: [
            ["Check the screws and parts", "Lay out all screws in the removal order."],
            ["Install the mainboard", "Align the ports with the case and tighten the screws gently."],
            ["Reconnect the display cable and keyboard cables", "Slide the cable in straight and close the latch."],
            ["Install the fan and heatsink", "Tighten the heatsink screws in the numbered order. If you removed it, apply a thin layer of new thermal paste first.", false, ["gaming", "laptop", "thinkpad"]],
            ["Install the Wi-Fi card, SSD and RAM", "Connect the antenna cables (black to the MAIN or marked 1 and gray to AUX or marked 2, if the card is marked). Push the RAM in at an angle until the clips snap."],
            ["Reconnect the battery last", "Press the battery connector firmly into its socket."],
            ["Close the bottom cover", "Press from the hinge toward the front until all clips click, then fit the screws in their original holes."],
            ["Test", "Connect the charger, power on, check the display, keyboard, Wi-Fi, fan and charging. Do not run heavy tests until you have checked the temperatures."]
        ],
        maintenance: [
            ["Keep vents clear", "Use it on a hard flat surface. Avoid beds and sofas."],
            ["Clean the vents and fans", "Clean dust once or twice a year, more often in dusty places."],
            ["Update Windows, drivers and BIOS", "Use the Lenovo or Acer support tools for your model."],
            ["Care for the battery", "Avoid heat. If you keep it plugged in most of the time, use the charge limit option in the manufacturer's app."],
            ["Back up your data", "Make regular backups to an external drive or the cloud."],
            ["Check the drive health", "Check the health of the SSD or HDD from time to time."],
            ["Replace thermal paste when needed", "For gaming laptops, if temperatures rise after cleaning, replace the paste every few years.", false, ["gaming"]],
            ["Clean the screen and keyboard", "Use a slightly damp microfiber cloth with the laptop off."]
        ]
    };
}

PROC.laptop = laptopProc("laptop");
PROC.thinkpad = laptopProc("thinkpad");
PROC.gaming = laptopProc("gaming");

/* Brand-specific manual names shown in the details page */
const MANUAL_HINT = {
    Lenovo: "For Lenovo, look for the Hardware Maintenance Manual for your exact model on the Lenovo support site.",
    Acer: "For Acer, look for the Service Guide or user manual for your exact model on the Acer support site.",
    Epson: "Epson publishes user guides on its support site. Detailed service manuals are for authorized technicians.",
    HP: "HP publishes maintenance and service guides for many models on its support site.",
    Canon: "Canon publishes user manuals on its support site. Detailed service manuals are for authorized technicians.",
    Brother: "Brother publishes user guides and some service information on its support site.",
    BenQ: "BenQ publishes user manuals on its support site.",
    Optoma: "Optoma publishes user manuals on its support site.",
    ViewSonic: "ViewSonic publishes user manuals on its support site."
};

/* ======================================
   HELPERS
   ====================================== */

/* Links to real photos and videos (opens Google Images / YouTube searches) */
function photosUrl(d) {
    return "https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(d.brand + " " + d.model);
}

function videoUrl(query) {
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(query);
}

/* Does a step/problem apply to this device? (device = null means show all) */
function fits(only, device) {
    if (!only || !device) return true;
    return [].concat(only).some(f => f === device.family || (f === "adf" && device.adf));
}

function esc(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function categoryInfo(id) {
    return CATEGORIES.find(c => c.id === id);
}

/* ======================================
   STATE
   ====================================== */

const state = {
    category: "Printer",
    brand: "All",
    query: "",
    current: null
};

const el = {
    tabs: document.getElementById("categoryTabs"),
    search: document.getElementById("searchInput"),
    brands: document.getElementById("brandFilters"),
    list: document.getElementById("deviceList"),
    noResults: document.getElementById("noResults"),
    browse: document.getElementById("browseArea"),
    details: document.getElementById("deviceDetails"),
    guidesTitle: document.getElementById("guidesTitle"),
    guideGrid: document.getElementById("guideGrid"),
    guideResult: document.getElementById("guideResult")
};

/* ======================================
   BROWSE: CATEGORY TABS, BRAND FILTERS, DEVICE GRID
   ====================================== */

function renderCategoryTabs() {
    el.tabs.innerHTML = CATEGORIES.map(cat => `
        <button type="button" class="category-btn ${cat.id === state.category && !state.query ? "active" : ""}"
                data-category="${cat.id}" role="tab">
            <span class="cat-icon">${cat.icon}</span>
            <span>${cat.label}</span>
        </button>
    `).join("");
}

function renderBrandFilters() {
    const brands = [...new Set(devices.filter(d => d.category === state.category).map(d => d.brand))];

    el.brands.hidden = !!state.query;

    el.brands.innerHTML = ["All", ...brands].map(brand => `
        <button type="button" class="filter-btn ${brand === state.brand ? "active" : ""}"
                data-brand="${esc(brand)}">${esc(brand)}</button>
    `).join("");
}

function matchingDevices() {
    const q = state.query.toLowerCase();

    if (q) {
        // search across every category
        return devices.filter(d =>
            (d.brand + " " + d.model + " " + d.type + " " + d.category + " " + categoryInfo(d.category).label)
                .toLowerCase().includes(q)
        );
    }

    return devices.filter(d =>
        d.category === state.category &&
        (state.brand === "All" || d.brand === state.brand)
    );
}

function renderDevices() {
    const list = matchingDevices();

    el.noResults.hidden = list.length > 0;

    el.list.innerHTML = list.map(d => {
        const index = devices.indexOf(d);
        return `
            <button type="button" class="printer-card" data-index="${index}">
                <span class="printer-brand">${esc(d.brand)}</span>
                ${state.query ? `<span class="printer-brand">${esc(d.category)}</span>` : ""}
                <h3>${esc(d.model)}</h3>
                <p>${esc(d.type)}</p>
                <span class="view-guide">View repair guides →</span>
            </button>
        `;
    }).join("");
}

function renderBrowse() {
    renderCategoryTabs();
    renderBrandFilters();
    renderDevices();
    renderGuides();
}

/* ======================================
   COMMON PROBLEMS SECTION (follows selected category)
   ====================================== */

function renderGuides() {
    const cat = categoryInfo(state.category);

    el.guidesTitle.textContent = "Common " + cat.singular + " Problems";

    el.guideGrid.innerHTML = PROBLEMS[state.category].map((p, i) => `
        <button type="button" class="guide-card" data-problem="${i}">
            <div class="guide-icon">${p.icon}</div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
        </button>
    `).join("");

    el.guideResult.innerHTML = "";
}

/* ======================================
   TROUBLESHOOTING STEPS (used by both the device page and the guides section)
   ====================================== */

function stepsHTML(problem, device) {
    const steps = problem.steps.filter(st => fits(st.only, device));

    return `
        <div class="diagnostic">
            <h3>${esc(problem.title)}: step-by-step</h3>

            <p class="diag-intro">
                Do the steps in order, from the simplest to the most technical.
                Confirm the fault before you replace any part.
                ${device ? "" : "Tags show which device types a step applies to."}
            </p>

            ${steps.map((st, i) => `
                <div class="repair-card">
                    <div class="repair-heading">
                        <span class="step-number">${i + 1}</span>
                        <h4>${esc(st.check)}</h4>
                        <span class="badge badge-${st.level}">${LEVEL_LABEL[st.level]}</span>
                        ${(!device && st.only) ? [].concat(st.only).map(f =>
                            `<span class="badge badge-family">${esc(FAMILY_LABEL[f] || f)}</span>`).join("") : ""}
                    </div>

                    <div class="repair-content">
                        <div class="repair-item">
                            <strong>Possible cause</strong>
                            <p>${esc(st.cause)}</p>
                        </div>
                        <div class="repair-item">
                            <strong>How to diagnose</strong>
                            <p>${esc(st.diagnose)}</p>
                        </div>
                        <div class="repair-item fix">
                            <strong>How to fix</strong>
                            <p>${esc(st.fix)}</p>
                        </div>
                        <div class="repair-item verify">
                            <strong>How to verify the repair</strong>
                            <p>${esc(st.verify)}</p>
                        </div>
                    </div>
                </div>
            `).join("")}

            ${device ? `
                <p class="video-hint">
                    <a class="manual-link" href="${videoUrl(device.brand + " " + device.model + " " + problem.title + " fix repair")}"
                       target="_blank" rel="noopener noreferrer">▶ Watch repair videos for this problem</a>
                </p>` : ""}

            <div class="notice">
                <strong>Technician reminder:</strong>
                Disconnect mains power and, for laptops, the battery before opening the device.
                Steps marked Technician involve live voltages or board-level work and should
                only be done by qualified personnel with the model's service manual.
            </div>
        </div>
    `;
}

/* ======================================
   DEVICE DETAILS PAGE
   ====================================== */

function numberedSteps(list, device) {
    const rows = list.filter(item => fits(item[3], device));

    return rows.map((item, i) => `
        <div class="step ${item[2] ? "warn" : ""}">
            <div class="step-number">${i + 1}</div>
            <div>
                <h4>${esc(item[0])}</h4>
                <p>${esc(item[1])}</p>
            </div>
        </div>
    `).join("");
}

function openDevice(device) {
    state.current = device;

    const cat = categoryInfo(device.category);
    const proc = PROC[device.family];
    const problems = PROBLEMS[device.category].filter(p => fits(p.only, device));
    const manualUrl = "https://www.google.com/search?q=" +
        encodeURIComponent(device.brand + " " + device.model + " service manual");

    el.browse.hidden = true;
    el.details.hidden = false;

    el.details.innerHTML = `
        <div class="details-actions">
            <button type="button" class="back-btn" data-action="back">← Back to ${esc(cat.label)}</button>
            <a class="manual-link" href="${manualUrl}" target="_blank" rel="noopener noreferrer">🔎 Find the official manual</a>
            <a class="manual-link" href="${photosUrl(device)}" target="_blank" rel="noopener noreferrer">🖼️ View photos</a>
        </div>

        <div class="details-header">
            <span class="printer-brand">${esc(device.brand)}</span>
            <span class="printer-brand">${esc(cat.singular)}</span>
            <span class="printer-brand">${esc(FAMILY_LABEL[device.family] || device.family)}</span>
            <h2>${esc(device.model)}</h2>
            <p>${esc(device.type)}</p>
        </div>

        <div class="tabs" role="tablist">
            <button type="button" class="tab-btn active" data-tab="troubleshooting">Troubleshooting</button>
            <button type="button" class="tab-btn" data-tab="disassembly">Disassembly</button>
            <button type="button" class="tab-btn" data-tab="assembly">Assembly</button>
            <button type="button" class="tab-btn" data-tab="maintenance">Maintenance</button>
            <button type="button" class="tab-btn" data-tab="videos">Videos</button>
        </div>

        <div id="tab-troubleshooting" class="tab-content active">
            <h3>Common problems</h3>
            <p>Select a problem to get the checks in the order you should do them.</p>

            <div class="problem-list">
                ${problems.map((p) => `
                    <button type="button" class="problem-btn" data-problem="${PROBLEMS[device.category].indexOf(p)}">
                        <strong>${p.icon} ${esc(p.title)}</strong>
                        <span>${esc(p.description)}</span>
                    </button>
                `).join("")}
            </div>

            <div id="diagnosticResult"></div>
        </div>

        <div id="tab-disassembly" class="tab-content">
            <h3>${esc(device.model)} disassembly guide</h3>

            <div class="notice">
                <strong>Please note:</strong> This is the general disassembly procedure for this
                device family (${esc(FAMILY_LABEL[device.family] || device.family)}). Screw positions,
                clip locations and the removal order differ between models. Confirm each step in the
                service manual for the ${esc(device.model)}. ${esc(MANUAL_HINT[device.brand] || "")}
            </div>

            <div class="notice">
                <strong>Safety:</strong>
                <ul>${proc.warnings.map(w => `<li>${esc(w)}</li>`).join("")}</ul>
            </div>

            <div class="tools-box">
                <strong>Tools you will need</strong>
                <ul>${proc.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
            </div>

            ${numberedSteps(proc.disassembly, device)}
        </div>

        <div id="tab-assembly" class="tab-content">
            <h3>${esc(device.model)} assembly guide</h3>
            <p>Assembly is the reverse of disassembly. Use your photos and your labeled screws.</p>
            ${numberedSteps(proc.assembly, device)}
        </div>

        <div id="tab-maintenance" class="tab-content">
            <h3>Preventive maintenance</h3>
            ${numberedSteps(proc.maintenance, device)}
        </div>

        <div id="tab-videos" class="tab-content">
            <h3>Video tutorials</h3>
            <p>Each button opens a YouTube search for the ${esc(device.brand)} ${esc(device.model)}.
               Pick a recent video with good reviews, and compare it with the steps on this page.
               Videos are made by other people, so check that the model matches yours before you
               follow them.</p>

            <div class="video-list">
                ${[
                    ["🔧", "How to disassemble", device.brand + " " + device.model + " disassembly teardown"],
                    ["🔩", "How to assemble (put it back)", device.brand + " " + device.model + " reassembly how to put back together"],
                    ...problems.map(p => [p.icon, "How to fix: " + p.title, device.brand + " " + device.model + " " + p.title + " fix repair"]),
                    ["🧼", "Cleaning and maintenance", device.brand + " " + device.model + " cleaning maintenance"]
                ].map(v => `
                    <a class="video-card" href="${videoUrl(v[2])}" target="_blank" rel="noopener noreferrer">
                        <span class="video-icon">${v[0]}</span>
                        <span>
                            <strong>${esc(v[1])}</strong>
                            <small>▶ Search on YouTube</small>
                        </span>
                    </a>
                `).join("")}
            </div>
        </div>
    `;

    el.details.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeDevice() {
    state.current = null;
    el.details.hidden = true;
    el.details.innerHTML = "";
    el.browse.hidden = false;
    document.getElementById("devices").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ======================================
   EVENTS
   ====================================== */

/* category tabs */
el.tabs.addEventListener("click", e => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;

    state.category = btn.dataset.category;
    state.brand = "All";
    state.query = "";
    el.search.value = "";
    renderBrowse();
});

/* brand filters */
el.brands.addEventListener("click", e => {
    const btn = e.target.closest("[data-brand]");
    if (!btn) return;

    state.brand = btn.dataset.brand;
    renderBrandFilters();
    renderDevices();
});

/* search (across all categories) */
el.search.addEventListener("input", () => {
    state.query = el.search.value.trim();
    renderCategoryTabs();
    renderBrandFilters();
    renderDevices();
});

/* device cards */
el.list.addEventListener("click", e => {
    const card = e.target.closest("[data-index]");
    if (!card) return;

    openDevice(devices[Number(card.dataset.index)]);
});

/* inside the device page */
el.details.addEventListener("click", e => {
    const back = e.target.closest("[data-action='back']");
    if (back) {
        closeDevice();
        return;
    }

    const tab = e.target.closest("[data-tab]");
    if (tab) {
        el.details.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b === tab));
        el.details.querySelectorAll(".tab-content").forEach(c =>
            c.classList.toggle("active", c.id === "tab-" + tab.dataset.tab));
        return;
    }

    const problemBtn = e.target.closest("[data-problem]");
    if (problemBtn && state.current) {
        const problem = PROBLEMS[state.current.category][Number(problemBtn.dataset.problem)];

        el.details.querySelectorAll(".problem-btn").forEach(b => b.classList.toggle("active", b === problemBtn));

        const result = document.getElementById("diagnosticResult");
        result.innerHTML = stepsHTML(problem, state.current);
        result.scrollIntoView({ behavior: "smooth", block: "start" });
    }
});

/* the common problems section */
el.guideGrid.addEventListener("click", e => {
    const card = e.target.closest("[data-problem]");
    if (!card) return;

    const problem = PROBLEMS[state.category][Number(card.dataset.problem)];

    el.guideGrid.querySelectorAll(".guide-card").forEach(c => c.classList.toggle("active", c === card));

    el.guideResult.innerHTML = stepsHTML(problem, null);
    el.guideResult.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ======================================
   INITIALIZE
   ====================================== */

renderBrowse();