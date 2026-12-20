
const printers = [
    { brand: "Epson", model: "EcoTank L3110", type: "Ink Tank All-in-One" },
    { brand: "Epson", model: "EcoTank L3150", type: "Wireless Ink Tank" },
    { brand: "Epson", model: "EcoTank L3210", type: "Ink Tank All-in-One" },
    { brand: "Epson", model: "L120", type: "Ink Tank Printer" },
    { brand: "Epson", model: "LX-310", type: "9-Pin Dot Matrix" },
    { brand: "Epson", model: "FX-890II", type: "24-Pin Dot Matrix" },

    { brand: "HP", model: "DeskJet 2720", type: "Inkjet All-in-One" },
    { brand: "HP", model: "Ink Tank 315", type: "Ink Tank All-in-One" },
    { brand: "HP", model: "LaserJet Pro M404", type: "Monochrome Laser" },

    { brand: "Canon", model: "PIXMA G2010", type: "MegaTank All-in-One" },
    { brand: "Canon", model: "PIXMA G3010", type: "Wireless MegaTank" },
    { brand: "Canon", model: "PIXMA G4010", type: "Wireless MegaTank" },

    { brand: "Brother", model: "DCP-T420W", type: "Ink Tank All-in-One" },
    { brand: "Brother", model: "DCP-T720DW", type: "Ink Tank All-in-One" },
    { brand: "Brother", model: "HL-L2350DW", type: "Monochrome Laser" }
];

// ======================================
// TROUBLESHOOTING DATABASE
// ======================================

const problems = [
    {
        id: "power",
        title: "No Power",
        description: "Printer does not turn on.",
        steps: [
            {
                check: "Electrical Outlet",
                cause: "The wall outlet has no electricity, a loose connection or a defective socket.",
                diagnosis: "Test the outlet using another working electrical device.",
                fix: "Use a confirmed working outlet. Have a damaged socket repaired by a qualified electrician.",
                verify: "Connect the printer to the working outlet and check whether its power indicator turns on."
            },
            {
                check: "Power Cord",
                cause: "The power cord may be broken internally, damaged or improperly connected.",
                diagnosis: "Inspect the cord, plug and printer inlet for cuts, burn marks or looseness. Try a known-good compatible cord if detachable.",
                fix: "Replace a damaged cord with a correctly rated compatible replacement. Never tape or bypass a damaged mains cord.",
                verify: "Reconnect the replacement cord and check whether the printer powers on."
            },
            {
                check: "Power Button or Switch",
                cause: "The power button, switch mechanism or its connection may be damaged.",
                diagnosis: "Check for a stuck button, physical damage or abnormal operation.",
                fix: "Replace the defective switch assembly using the correct service procedure.",
                verify: "Operate the switch and observe whether the printer starts normally."
            },
            {
                check: "Internal Power Supply",
                cause: "The power supply may have a failed fuse, damaged components or an output fault.",
                diagnosis: "A qualified technician should inspect the power supply using the model's service procedure and appropriate test equipment.",
                fix: "Replace or professionally repair the faulty power supply using compatible parts. Never bypass fuses.",
                verify: "After safe reassembly, check startup and confirm normal operation without abnormal heat or smell."
            },
            {
                check: "DC Power Connector",
                cause: "A loose or damaged internal power connector or wiring harness may interrupt power delivery.",
                diagnosis: "With the printer unplugged, inspect accessible connectors and wiring for visible damage.",
                fix: "Reseat identified connectors according to the service manual. Replace damaged wiring or connectors with correct parts.",
                verify: "Reassemble the printer and perform a normal startup test."
            },
            {
                check: "Mainboard",
                cause: "The main logic board may have damaged power-management circuitry or other component failures.",
                diagnosis: "If the external supply and connections are confirmed good, a qualified technician can perform model-specific board diagnosis.",
                fix: "Repair the identified faulty circuit or replace the mainboard with a compatible board. Check the original cause before installing another board.",
                verify: "Test startup, indicator lights, initialization and a printer self-test."
            }
        ]
    },

    {
        id: "paper",
        title: "Paper Jam",
        description: "Paper is stuck or cannot feed.",
        steps: [
            {
                check: "Incorrect Paper Loading",
                cause: "Paper may be overloaded, incorrectly positioned or outside supported specifications.",
                diagnosis: "Inspect the paper tray, guides and paper size.",
                fix: "Remove excess paper, fan the stack, adjust guides and use supported paper.",
                verify: "Print several test pages and observe whether paper feeds correctly."
            },
            {
                check: "Pickup Roller",
                cause: "The pickup roller may be dirty, worn or unable to grip paper.",
                diagnosis: "Inspect the accessible pickup roller for dust, contamination or visible wear.",
                fix: "Clean it using the manufacturer's approved method. Replace the roller if worn or damaged.",
                verify: "Load paper and perform multiple pickup tests."
            },
            {
                check: "Separation Pad",
                cause: "A worn or contaminated separation pad may cause multiple sheets to feed together.",
                diagnosis: "Check whether the printer picks up multiple sheets at once.",
                fix: "Clean or replace the separation pad according to the model's service instructions.",
                verify: "Test with a small stack of paper and check for double feeding."
            },
            {
                check: "Paper Path Obstruction",
                cause: "Paper scraps, foreign objects or damaged guides may block the paper path.",
                diagnosis: "Inspect accessible paper paths and rollers using a flashlight.",
                fix: "Carefully remove visible obstructions. Replace damaged paper guides if necessary.",
                verify: "Run a test print and check whether paper travels through the entire path."
            },
            {
                check: "Paper Sensor",
                cause: "A dirty sensor, stuck sensor flag or defective sensor may incorrectly report a paper jam.",
                diagnosis: "Check the sensor and its flag using the model's service manual.",
                fix: "Clean the sensor using the approved method. Correct a displaced flag or replace a defective sensor assembly.",
                verify: "Restart the printer and check whether the paper jam indication disappears."
            },
            {
                check: "Feed Motor or Drive Mechanism",
                cause: "The motor, gears or drive mechanism may be damaged or unable to move the paper rollers.",
                diagnosis: "Check for abnormal noises and inspect accessible mechanical parts with the printer unplugged.",
                fix: "Remove documented obstructions and replace defective gears, motors or drive components as specified by the service manual.",
                verify: "Perform a paper-feed test and observe whether the mechanism operates normally."
            }
        ]
    },

    {
        id: "quality",
        title: "Poor Print Quality",
        description: "Faded, blurry or streaked printing.",
        steps: [
            {
                check: "Ink or Toner Level",
                cause: "Ink or toner may be insufficient or the consumable may not be installed correctly.",
                diagnosis: "Check ink levels, cartridge status or toner warnings.",
                fix: "Refill using the correct ink where supported, or replace the appropriate cartridge or toner.",
                verify: "Print a test page and inspect the density and consistency."
            },
            {
                check: "Clogged Printhead",
                cause: "Dried ink or clogged nozzles may prevent ink from reaching the paper.",
                diagnosis: "Perform a nozzle check and inspect the printed pattern for missing lines.",
                fix: "Use the manufacturer's printhead cleaning utility. Avoid excessive cleaning cycles. Seek professional printhead servicing if the problem persists.",
                verify: "Run another nozzle check and compare the results."
            },
            {
                check: "Printhead Alignment",
                cause: "Incorrect printhead alignment may cause blurry text, double images or misaligned lines.",
                diagnosis: "Print an alignment or calibration pattern.",
                fix: "Run the printer's built-in printhead alignment procedure.",
                verify: "Print another document and check whether text and images are properly aligned."
            },
            {
                check: "Encoder Strip",
                cause: "A dirty or damaged encoder strip may cause incorrect carriage positioning.",
                diagnosis: "Inspect the encoder strip for contamination or damage using the model-specific service procedure.",
                fix: "Clean only using the manufacturer's approved method. Replace a damaged encoder strip with the correct part.",
                verify: "Perform a test print and check carriage movement and print alignment."
            },
            {
                check: "Cartridge or Drum Unit",
                cause: "A defective cartridge or worn drum may cause streaks, spots or faded printing.",
                diagnosis: "Inspect the consumable for damage, contamination or end-of-life warnings.",
                fix: "Replace the defective cartridge or drum using the correct compatible component.",
                verify: "Print a diagnostic page and check whether the defects disappear."
            },
            {
                check: "Fuser Assembly",
                cause: "In laser printers, an improperly operating fuser may cause toner to smear or fail to bond correctly.",
                diagnosis: "Check for smudging or loose toner and inspect the fuser according to the service manual.",
                fix: "Allow the fuser to cool before servicing. Replace the defective fuser assembly with the correct part.",
                verify: "Print a test page and check toner adhesion."
            }
        ]
    },

    {
        id: "offline",
        title: "Printer Offline",
        description: "Computer cannot communicate with printer.",
        steps: [
            {
                check: "USB Cable",
                cause: "The USB cable may be defective, loose or connected to an incorrect port.",
                diagnosis: "Inspect both ends and try another compatible USB cable or computer port.",
                fix: "Reconnect the cable or replace it with a compatible working cable.",
                verify: "Check whether the computer detects the printer."
            },
            {
                check: "Wi-Fi Connection",
                cause: "The printer may be disconnected from the wireless network.",
                diagnosis: "Check the printer's network status and confirm that the computer and printer are on the appropriate network.",
                fix: "Reconnect the printer to the correct Wi-Fi network using the manufacturer's setup procedure.",
                verify: "Print a network status page and test a wireless print job."
            },
            {
                check: "Printer Queue",
                cause: "Stuck print jobs or a paused queue may prevent new documents from printing.",
                diagnosis: "Open the computer's printer queue and check for pending or failed jobs.",
                fix: "Cancel stuck jobs and resume the queue. Make sure the printer is not set to offline.",
                verify: "Send a new test document."
            },
            {
                check: "Printer Driver",
                cause: "An outdated, corrupted or incorrect driver may prevent communication.",
                diagnosis: "Check the installed driver and compare it with the exact printer model and operating system.",
                fix: "Install the correct driver from the manufacturer's official support website.",
                verify: "Print a test page using the newly installed driver."
            },
            {
                check: "IP Address or Network Port",
                cause: "The printer's IP address may have changed or the computer may be using an incorrect network port.",
                diagnosis: "Compare the printer's current network address with the address configured on the computer.",
                fix: "Correct the printer port or configure a stable network address using supported network settings.",
                verify: "Test network connectivity and send a test print."
            }
        ]
    },

    {
        id: "noise",
        title: "Unusual Noise",
        description: "Grinding, clicking or abnormal sounds.",
        steps: [
            {
                check: "Foreign Objects",
                cause: "Paper clips, torn paper or other objects may be stuck inside the printer.",
                diagnosis: "Power off and unplug the printer. Inspect accessible areas using a flashlight.",
                fix: "Carefully remove accessible foreign objects without damaging rollers, cables or sensors.",
                verify: "Reconnect only after proper reassembly and check whether the noise disappears."
            },
            {
                check: "Pickup Roller",
                cause: "A worn or displaced roller may produce slipping or clicking sounds.",
                diagnosis: "Inspect the accessible roller for damage or incorrect positioning.",
                fix: "Clean or replace the pickup roller using the correct replacement part.",
                verify: "Perform several paper-feed tests."
            },
            {
                check: "Gear Assembly",
                cause: "Broken teeth, worn gears or incorrect gear positioning may cause grinding or clicking.",
                diagnosis: "Inspect the gear assembly with the printer unplugged, following the service manual.",
                fix: "Replace damaged gears and restore documented gear alignment. Do not force the mechanism.",
                verify: "Perform the manufacturer's mechanical test procedure."
            },
            {
                check: "Carriage Belt",
                cause: "A loose, damaged or displaced carriage belt may cause abnormal carriage movement.",
                diagnosis: "Inspect the belt and its documented tensioning arrangement.",
                fix: "Replace a damaged belt or correctly reinstall it following the service manual.",
                verify: "Check that carriage movement is smooth."
            },
            {
                check: "Motor Assembly",
                cause: "A defective motor or obstructed drive mechanism may produce abnormal sounds.",
                diagnosis: "Identify when the noise occurs and inspect the relevant motor and drive assembly.",
                fix: "Remove documented obstructions or replace the defective motor or drive assembly.",
                verify: "Run the appropriate startup and print tests."
            }
        ]
    },

    {
        id: "lines",
        title: "Lines on Printed Paper",
        description: "Horizontal or vertical lines appear.",
        steps: [
            {
                check: "Clogged Nozzles",
                cause: "Missing ink nozzles may create horizontal white lines or gaps in inkjet prints.",
                diagnosis: "Print a nozzle check pattern.",
                fix: "Run the manufacturer's recommended cleaning procedure. If cleaning fails, arrange professional printhead servicing.",
                verify: "Print another nozzle check and compare the patterns."
            },
            {
                check: "Encoder Strip",
                cause: "Contamination or damage to the encoder strip may cause incorrect printhead positioning.",
                diagnosis: "Inspect the strip using the model's service procedure.",
                fix: "Clean using the approved method or replace the damaged strip.",
                verify: "Run a test print and inspect the alignment."
            },
            {
                check: "Toner Cartridge",
                cause: "Uneven toner distribution or a defective cartridge may cause repeated lines or streaks.",
                diagnosis: "Inspect the cartridge and print a diagnostic page.",
                fix: "Replace the defective toner cartridge with the correct model-compatible cartridge.",
                verify: "Print another page and check whether the lines disappear."
            },
            {
                check: "Drum Unit",
                cause: "A scratched, contaminated or worn drum may produce repeating marks or lines.",
                diagnosis: "Inspect the drum following the manufacturer's procedure. Avoid touching its sensitive surface.",
                fix: "Replace the drum unit if defective. Clean only where explicitly permitted by the manufacturer.",
                verify: "Print a test page and inspect the output."
            },
            {
                check: "Printhead or Imaging Assembly",
                cause: "A damaged printhead or imaging component may cause persistent print defects.",
                diagnosis: "Compare diagnostic patterns and inspect the relevant assembly using the service manual.",
                fix: "Have the defective assembly professionally serviced or replaced with the correct part.",
                verify: "Run the manufacturer's print quality and alignment tests."
            }
        ]
    }
];

// ======================================
// DISPLAY PRINTERS
// ======================================

function displayPrinters(list) {

    const printerList = document.getElementById("printerList");

    printerList.innerHTML = "";

    document.getElementById("noResults").hidden = list.length > 0;

    list.forEach(printer => {

        const card = document.createElement("div");

        card.className = "printer-card";

        card.innerHTML = `
            <span class="printer-brand">${printer.brand}</span>
            <h3>${printer.model}</h3>
            <p>${printer.type}</p>
            <span class="view-guide">View Repair Guides →</span>
        `;

        card.addEventListener("click", () => openPrinter(printer));

        printerList.appendChild(card);
    });
}

// ======================================
// SEARCH
// ======================================

function searchPrinter() {

    const query = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const results = printers.filter(printer => {

        return (
            printer.brand.toLowerCase().includes(query) ||
            printer.model.toLowerCase().includes(query) ||
            printer.type.toLowerCase().includes(query)
        );

    });

    displayPrinters(results);

    document.getElementById("printers").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("searchInput")
    .addEventListener("keydown", event => {

        if (event.key === "Enter") {
            searchPrinter();
        }

    });

// ======================================
// FILTER BY BRAND
// ======================================

function filterBrand(brand) {

    document.getElementById("searchInput").value = "";

    const results = printers.filter(printer =>
        printer.brand === brand
    );

    displayPrinters(results);

    document.getElementById("printers").scrollIntoView({
        behavior: "smooth"
    });
}

// ======================================
// SHOW ALL
// ======================================

function showAllPrinters() {

    document.getElementById("searchInput").value = "";

    displayPrinters(printers);
}

// ======================================
// OPEN PRINTER
// ======================================

function openPrinter(printer) {

    const details = document.getElementById("printerDetails");

    details.innerHTML = `

        <div class="details-header">

            <button class="back-btn" onclick="backToPrinters()">
                ← Back to Printers
            </button>

            <span class="printer-brand">${printer.brand}</span>

            <h2>${printer.model}</h2>

            <p>${printer.type}</p>

        </div>

        <div class="tabs">

            <button class="tab-btn active"
                onclick="openTab(event, 'troubleshooting')">
                Troubleshooting
            </button>

            <button class="tab-btn"
                onclick="openTab(event, 'disassembly')">
                Disassembly
            </button>

            <button class="tab-btn"
                onclick="openTab(event, 'assembly')">
                Assembly
            </button>

            <button class="tab-btn"
                onclick="openTab(event, 'maintenance')">
                Maintenance
            </button>

        </div>

        <div id="troubleshooting" class="tab-content active">

            <h3>Common Printer Problems</h3>

            <p>Select a problem to see possible causes and repair solutions.</p>

            <div class="problem-list" id="problemList"></div>

            <div id="diagnosticResult"></div>

        </div>

        <div id="disassembly" class="tab-content">

            <h3>Printer Disassembly Guide</h3>

            <div class="notice">
                These are general preparation steps, not verified model-specific
                removal instructions. Follow the exact model's service manual.
            </div>

            <div id="disassemblySteps"></div>

        </div>

        <div id="assembly" class="tab-content">

            <h3>Printer Assembly Guide</h3>

            <div id="assemblySteps"></div>

        </div>

        <div id="maintenance" class="tab-content">

            <h3>Preventive Maintenance</h3>

            <div id="maintenanceSteps"></div>

        </div>

    `;

    displayProblems();

    displaySteps("disassemblySteps", [
        [
            "Prepare your tools",
            "Prepare suitable screwdrivers, tweezers, cleaning materials and a screw organizer."
        ],
        [
            "Document the printer",
            "Take pictures of the printer exterior, cables, connectors and component positions."
        ],
        [
            "Disconnect power",
            "Turn off and unplug the printer. Disconnect USB and network cables. Allow hot components to cool."
        ],
        [
            "Remove external accessories",
            "Remove removable trays, paper supports and accessories according to the service manual."
        ],
        [
            "Remove printer covers",
            "Follow the model-specific cover removal sequence. Locate screws and release clips without forcing them."
        ],
        [
            "Identify internal components",
            "Identify the power supply, mainboard, rollers, sensors, carriage and other assemblies."
        ],
        [
            "Disconnect internal cables if required",
            "Label connectors and photograph their positions. Handle connectors carefully."
        ],
        [
            "Inspect the target component",
            "Check the specific component related to the reported problem. Avoid unnecessary disassembly."
        ]
    ]);

    displaySteps("assemblySteps", [
        [
            "Prepare all components",
            "Make sure all parts, screws and connectors are accounted for."
        ],
        [
            "Reinstall internal assemblies",
            "Follow the manufacturer's documented installation order."
        ],
        [
            "Reconnect cables",
            "Check connector orientation and ensure flexible cables are properly seated."
        ],
        [
            "Check cable routing",
            "Make sure cables are not pinched or interfering with moving components."
        ],
        [
            "Reinstall printer covers",
            "Secure all screws and clips in their original positions."
        ],
        [
            "Perform final inspection",
            "Check for loose screws, misplaced components and obstructions."
        ],
        [
            "Test the printer",
            "Reconnect power only after the enclosure is fully assembled and follow the manufacturer's test procedure."
        ]
    ]);

    displaySteps("maintenanceSteps", [
        [
            "Clean the exterior",
            "Use a soft, lint-free cloth."
        ],
        [
            "Inspect the paper path",
            "Remove accessible paper scraps and dust according to manufacturer instructions."
        ],
        [
            "Inspect rollers",
            "Check for dirt, wear or damage."
        ],
        [
            "Check ink or toner",
            "Inspect consumable levels and use compatible supplies."
        ],
        [
            "Perform print quality checks",
            "Run the appropriate nozzle check, alignment or diagnostic page."
        ],
        [
            "Record maintenance",
            "Document the date, printer condition and any parts replaced."
        ]
    ]);

    document.getElementById("guides").scrollIntoView({
        behavior: "smooth"
    });
}

// ======================================
// DISPLAY PROBLEMS
// ======================================

function displayProblems() {

    const problemList = document.getElementById("problemList");

    problemList.innerHTML = "";

    problems.forEach(problem => {

        const button = document.createElement("button");

        button.className = "problem-btn";

        button.innerHTML = `
            <strong>${problem.title}</strong>
            <span>${problem.description}</span>
        `;

        button.addEventListener("click", () => {
            showDiagnosis(problem);
        });

        problemList.appendChild(button);
    });
}

// ======================================
// DETAILED DIAGNOSTIC AND REPAIR
// ======================================

function showDiagnosis(problem) {

    const result = document.getElementById("diagnosticResult");

    result.innerHTML = `

        <div class="diagnostic">

            <h3>${problem.title} - Repair Procedure</h3>

            <p>
                Follow each diagnostic step in order.
                Identify the cause before replacing any component.
            </p>

            ${problem.steps.map((step, index) => `

                <div class="repair-card">

                    <div class="repair-heading">

                        <span class="step-number">
                            ${index + 1}
                        </span>

                        <h4>${step.check}</h4>

                    </div>

                    <div class="repair-content">

                        <div class="repair-item">
                            <strong>Possible Cause</strong>
                            <p>${step.cause}</p>
                        </div>

                        <div class="repair-item">
                            <strong>How to Diagnose</strong>
                            <p>${step.diagnosis}</p>
                        </div>

                        <div class="repair-item fix">
                            <strong>How to Fix</strong>
                            <p>${step.fix}</p>
                        </div>

                        <div class="repair-item verify">
                            <strong>How to Verify the Repair</strong>
                            <p>${step.verify}</p>
                        </div>

                    </div>

                </div>

            `).join("")}

            <div class="notice">
                <strong>Technician Reminder:</strong>
                Do not replace components without confirming the fault.
                Disconnect mains power before opening the printer.
                Live electrical testing and board-level repairs require
                qualified personnel and appropriate safety equipment.
            </div>

        </div>

    `;
}

// ======================================
// GENERIC STEP DISPLAY
// ======================================

function displaySteps(elementId, steps) {

    const container = document.getElementById(elementId);

    container.innerHTML = steps.map((step, index) => `

        <div class="step">

            <div class="step-number">
                ${index + 1}
            </div>

            <div>

                <h4>${step[0]}</h4>

                <p>${step[1]}</p>

            </div>

        </div>

    `).join("");
}

// ======================================
// SWITCH TABS
// ======================================

function openTab(event, tabId) {

    const contents = document.querySelectorAll(".tab-content");

    const buttons = document.querySelectorAll(".tab-btn");

    contents.forEach(content => {
        content.classList.remove("active");
    });

    buttons.forEach(button => {
        button.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");

    event.currentTarget.classList.add("active");
}

// ======================================
// BACK TO PRINTER LIST
// ======================================

function backToPrinters() {

    document.getElementById("printerDetails").innerHTML = `

        <div class="empty-state">

            <h2>Select a Printer</h2>

            <p>
                Choose a printer model above to access its
                troubleshooting and repair guides.
            </p>

        </div>

    `;

    document.getElementById("printers").scrollIntoView({
        behavior: "smooth"
    });
}

// ======================================
// INITIALIZE
// ======================================

displayPrinters(printers);
