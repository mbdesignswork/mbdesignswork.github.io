/* The page order also defines the previous and next links. Headings receive searchable deep links. */
(() => {
  "use strict";
  const page = (id, title, summary, keywords, body, label) => ({ id, title, summary, keywords, body, label });
  window.VCTopics = [
    { name: "Getting started", icon: "start", pages: [
      page("start", "Your first project",
        "Open an editable practice board, trace a connection and make a change you can check after reopening.",
        "install setup launch beginner first steps welcome new tutorial practice sample getting started Windows", `
        <h2>Start ViaCraft on Windows</h2>
        <p>This guide follows the Windows development build. If your menus look different, <a href="#limits/check-your-build">check which tools your copy includes</a>.</p>
        <p>Open <strong>MB ViaCraft</strong> from Start. If your copy came as the Windows suite installer, run the trusted setup once and look for <strong>MB ViaCraft (Private Beta)</strong>. Keep working projects in a writable local folder outside the application. You can use local examples without an account.</p>
        <h2>Explore a timer board</h2>
        <ol>
          <li>In <strong>Projects</strong>, choose <strong>Try enclosure fit</strong>. Select <strong>44 mm</strong> and choose <strong>Open</strong>. This creates a fresh Timer555 example with a case. Allow the first check to finish.</li>
          <li>Choose <strong>Back to PCB</strong>, then press <kbd>2</kbd> for Layout. Choose <strong>Fit</strong> if the board is out of view.</li>
          <li>Open <strong>Nets</strong>, type <code>J1</code> and press <kbd>Enter</kbd>. In <strong>Details</strong>, check pins 1, 2 and 3. The practice header should show <code>+5V</code>, <code>GND</code> and <code>OUT</code> in that order.</li>
          <li>Click a pad and open <strong>Properties</strong> with <kbd>F11</kbd> if needed. Read its net. Press <kbd>3</kbd> and click the header model to select its footprint. Press <kbd>2</kbd> to see it on the board again.</li>
        </ol>
        <p>For a second check, <a href="#filter/timer555">find only the five ground pads</a>. Use this example to practise viewing and selection. Its tracks are already in place.</p>
        <h2>Make a change and reopen it</h2>
        <ol>
          <li>Switch to <strong>Schematic</strong>. Click an empty part of the page. Under <strong>Properties</strong>, change the title to <strong>Timer practice</strong> and choose <strong>Apply settings</strong>.</li>
          <li>Choose <strong>Save All</strong>. Use <strong>Open / Recent → Open project folder</strong> to locate the files you just changed. Close the project and reopen that same <code>.kicad_pro</code>.</li>
          <li>Open Properties again and confirm the saved title. If you start <strong>Try enclosure fit</strong> a second time, you will see a fresh copy.</li>
        </ol>
        <h2>Make your own board</h2>
        <p><a href="#projects/new">Create a blank project</a>. Add <a href="#components">components</a>, <a href="#schematic">draw wires</a> and <a href="#update-pcb">update the PCB</a>. Set up the <a href="#board-shape">outline</a> and <a href="#rules">rules</a> before placing parts. Then <a href="#routing">route the board</a>, <a href="#zones">refill copper</a> and <a href="#checks">run the checks</a>.</p>
      `),
      page("projects", "Projects and files",
        "Create a new folder, reopen the right design and keep all of its documents together.",
        "new open file launch recent save restore start Ctrl N O Ctrl Alt S project path files backup KiCad extensions example sample", `
        <h2 id="new">Create a blank project</h2>
        <ol>
          <li>From <strong>Projects</strong>, choose <strong>New project</strong> or press <kbd>Ctrl+N</kbd>. Enter a short name such as <code>Indicator</code> without an extension.</li>
          <li>Browse to an existing parent folder on a fixed local drive. ViaCraft will make a new subfolder. If <code>Indicator</code> already exists, even if empty, choose a different name.</li>
          <li>Check the preview and select <strong>Create and open</strong>. Expect a blank schematic and a two-layer board. The new board needs a <a href="#board-shape">closed outline</a>.</li>
        </ol>
        <p>Use up to 64 characters in the name and 240 in the full path. Avoid reserved Windows names, leading or trailing spaces and dots, <code>$</code>, <code>%</code>, links and offline-only folders.</p>
        <h2>Open an existing project</h2>
        <p>Use <strong>Open project</strong> or <kbd>Ctrl+O</kbd>. You can also drop a local file on Projects. Open the project for the schematic first or choose the PCB to start on the board. Work on a complete copy when testing an unfamiliar design.</p>
        <table><thead><tr><th>File</th><th>What to keep</th></tr></thead><tbody>
          <tr><td><code>.kicad_pro</code></td><td>The project settings. Keep the board and root schematic beside this file with the same base name.</td></tr>
          <tr><td><code>.kicad_sch</code></td><td>The root schematic and each referenced child sheet, with the same relative paths.</td></tr>
          <tr><td><code>.kicad_pcb</code></td><td>The physical board, footprints, tracks, Edge.Cuts and saved fills.</td></tr>
          <tr><td><code>.kicad_dru</code> and <code>.kicad_wks</code></td><td>Custom design rules and drawing sheets, when used.</td></tr>
          <tr><td>Library tables and assets</td><td>Keep projects with their referenced symbols, footprints and 3D models. Use <a href="#travel">Travel copy</a> to review dependencies.</td></tr>
        </tbody></table>
        <p>For a <code>.PrjPcb</code>, <code>.SchDoc</code> or <code>.PcbDoc</code>, follow <a href="#migration">the migration guide</a>.</p>
        <h2>Find the right copy</h2>
        <p>Press <kbd>Ctrl+F</kbd> in Projects and type part of the name or folder. Check the path when names repeat. Use the arrow keys and <kbd>Enter</kbd>. The star pins a shortcut. The × removes that shortcut and leaves the files in place.</p>
        <p><strong>Open sample</strong> resumes the latest saved practice project or creates the first one. Use <strong>Another sample</strong> to start a separate copy. Check <strong>Show older examples</strong> for previous work.</p>
        <h2>Add a schematic page</h2>
        <p>In the editor, use <strong>Projects → + Sheet</strong>. Pick the kind of page you need.</p>
        <ul>
          <li><strong>New schematic page</strong> adds a page alongside the current sheet. Type a name such as <em>Power</em> and press Enter. It starts with the current paper size and title block. Check the title in Properties.</li>
          <li><strong>Add existing page as copy</strong> copies a single modern <code>.kicad_sch</code> into this project. The original stays where it is. Recheck designators, global labels and power nets before updating the PCB. A reused page ID or an existing destination blocks the copy.</li>
          <li><strong>Place hierarchical sheet</strong> draws a block on the current page. Use it when the new circuit should connect through sheet entries. A file with child sheets belongs in this workflow.</li>
        </ul>
        <p>Open the schematic to see page numbers under <strong>Source Documents</strong>. Double-click a page or filter by name and press Enter. The number keys still switch workspaces. <strong>Files</strong> shows the folder view and <strong>Groups</strong> restores the document list.</p>
        <p>Right-click the project to check the schematic or add a build under <strong>Variants</strong>. Double-click a variant to view it. Choose <strong>Save All</strong> and keep the project file with every sheet. Before release, verify the pages, included parts and assembly variant in each output.</p>
        <h2>Save both documents</h2>
        <p>Complete any placement or route. Choose <strong>Save All</strong> or press <kbd>Ctrl+Alt+S</kbd>. This writes to the open files, including any detached editor. It saves the schematic first, then the board. If the second save fails, preserve the first one and check which document is still marked as changed.</p>
        <aside>Saving leaves <a href="#update-pcb">Update PCB</a>, rule checks and <a href="#github">GitHub</a> as separate actions. A saved schematic change can still be missing from the PCB.</aside>
      `),
      page("workspace", "Navigate the workspace",
        "Switch editors, find hidden panels and open a second view without losing your place.",
        "tabs window docking zoom pan toolbars panel tools missing theme dark Christmas display navigation detached multiple monitors shortcuts", `
        <h2>Find a command</h2>
        <ol>
          <li>Select <strong>Schematic</strong> or <strong>PCB</strong>. The menu and command row follow the active editor. Hover over an icon to read its name. Open <strong>…</strong> for commands that do not fit.</li>
          <li>Choose <strong>Panels</strong> at the lower right. Use <strong>Properties</strong> for selected objects or click a blank area for document settings. <kbd>F11</kbd> shows or hides the panel.</li>
          <li>Open <strong>Projects</strong> for the file tree, <strong>Navigator</strong> for schematic sheets or <strong>View Configuration</strong> for PCB layers and objects. Choose <strong>Panels → Editor Toolbars</strong> to reveal the editor’s original controls.</li>
        </ol>
        <p>On the PCB, look for <strong>File, Edit, View, Project, Place, Design, Tools, Route, Reports, Window</strong> and <strong>Help</strong>. When space is limited, look under <strong>Menus</strong>. Use <strong>Tools → Preferences</strong> for preferences. The <strong>Reports</strong> menu includes Nets and Routed Lengths and Print and Export. The main <strong>Inspect</strong> tab still reads the saved project.</p>
        <h2 id="panels">Pin, hide or restore panels</h2>
        <ol>
          <li>Choose <strong>Window → Design Layout</strong>. Look for Projects on the left, Properties on the right and, on the PCB, View Configuration along the bottom.</li>
          <li>Click the pin beside a docked panel’s title to let it hide. Finish the current drawing tool and hover over the panel’s edge tab to open it temporarily. Click the tab to toggle it. Click the canvas to return to the drawing.</li>
          <li>To keep a panel open, click its pin again or select the panel under <strong>Panels → Keep Pinned</strong>. A floating panel needs to be docked first. Pin choices are stored locally.</li>
          <li>Choose <strong>Window → Focus on Canvas</strong> to hide the panels for more space. Use <strong>Window → Panels</strong> to bring back a single panel or <strong>Design Layout</strong> to restore the main set.</li>
        </ol>
        <p>To change tasks, open <strong>Panels → Panel Layouts</strong>. Choose <strong>Layout and Routing</strong> or <strong>Schematic Editing</strong>, <strong>Component Placement</strong>, <strong>Design Review</strong> or <strong>Hide Docked Panels</strong>. Floating windows stay in place. An unpinned panel stays on its edge tab. In PCB Design Review, open <strong>PCB Violations</strong> to locate findings from your last check.</p>
        <p>Open <strong>View → Quick Toolbar</strong> in the PCB editor. <strong>Pinned above canvas</strong> keeps the routing icons visible. <strong>Floating over canvas</strong> puts them over the drawing. Choose <strong>Hidden</strong> to turn them off. ViaCraft remembers your choice. Use an arrow or right-click an icon to see related commands. Open <strong>Help → Board Shape Guide</strong> for the <a href="#board-shape">outline tools</a>.</p>
        <h2>Move around the drawing</h2>
        <p>Point at a detail and use <kbd>Ctrl</kbd> with the mouse wheel to zoom. You can also drag vertically with the middle button or with <kbd>Ctrl</kbd> and the right button. Right-drag to pan. Choose <strong>Fit</strong> to bring the document back into view.</p>
        <p>Finish the current tool before switching tabs. Press <kbd>Ctrl+Tab</kbd> to switch between the schematic and PCB. From a project tool such as Inspect or Simulation, press <kbd>Esc</kbd> to return to the last editor. A part still attached to the pointer needs a click to place it.</p>
        <h2>Arrange tabs and windows</h2>
        <ul>
          <li>Drag a tab to change the order. Right-click for pinning, grouping and sheet tabs. Check the page number when several instances use the same sheet name.</li>
          <li>For two views of one project, choose <strong>Window → Pop Out Active Tab</strong>. Move the separate editor to another display or use <strong>Tile Side by Side</strong> or <strong>Tile Above and Below</strong>. <strong>Window → Dock Tab Back</strong> or closing that extra window restores the tab. Closing the main project affects both editors.</li>
          <li>For a different project, choose <strong>New window</strong> or <kbd>Ctrl+Alt+N</kbd>. In a narrow window, look under <strong>Open / Recent</strong>. The second window has its own settings and library registrations. Opening the same project twice for editing is blocked.</li>
        </ul>
        <h2>Change the display</h2>
        <p>Use <kbd>Ctrl+T</kbd> in Projects or <strong>Theme</strong> at the editor’s lower left. Pick a palette, then turn on <strong>PCB background</strong> or <strong>Schematic background</strong> to show a picture in the editor. Both start off. <strong>Choose background image…</strong> accepts a local PNG or JPEG up to 20 MB. Use <strong>Rotate background</strong> to turn a personal picture left, right or upside down. Reset rotation restores its original orientation without changing the file.</p>
        <p>For a see-through board, enable <strong>PCB background</strong> and select <strong>Theme → PCB transparency</strong>. Choose opaque, 25%, 50%, 75% or fully transparent. Only the board interior fades. The grid, traces, pads and outline remain visible. The setting applies to the 2D OpenGL workspace and stays separate from the schematic, plots and fabrication files.</p>
        <p>Turn on <strong>Schematic background</strong> first. Open <strong>Theme → Schematic page transparency</strong>. Start with 25% to keep text legible, try 50% or 75% to see more of the picture, or choose <strong>Fully transparent</strong> for a faint grid over the image. <strong>Opaque</strong> keeps the picture outside the page. The setting is saved on this computer. It changes only the editor view.</p>
        <p>Choose <strong>Use theme artwork</strong> to switch back to the built-in scenes. Each theme has a standard and a panoramic view. ViaCraft fits the picture to the drawing area when you resize the window or open panels. Some edges may be cropped. These OpenGL backgrounds stay out of design files and plots.</p>
        <p> On a blank schematic selection in Properties, choose <strong>Fast</strong> or <strong>Sharp</strong> to change line smoothing. Sharp uses more graphics memory.</p>
        <p>The sun or moon at the top of this guide changes only the documentation. Press <kbd>/</kbd> to search the guide and <kbd>Esc</kbd> to close the results.</p>
      `, "Workspace and display"),
      page("defaults", "Paper and title blocks",
        "Apply settings to the current drawing and choose which details future projects should reuse.",
        "defaults page portrait landscape letter sheet paper size border title revision author date company designer engineer template orientation", `
        <h2>Set the drawing sheet</h2>
        <ol>
          <li>Open <strong>Schematic</strong>. Finish any tool and click empty space. Press <kbd>F11</kbd> if Properties is closed. If you see pin details, clear the symbol selection.</li>
          <li>Choose the paper size and orientation. For <strong>MB Letter</strong>, choose US Letter and then portrait or landscape. Under <strong>Project template</strong>, select <strong>MB Letter</strong>, <strong>KiCad default</strong> or <strong>Browse</strong> for a trusted drawing sheet.</li>
          <li>With MB Letter, choose <strong>Designer</strong> or <strong>Engineer</strong> and enter the name. Complete the title, company, revision and date. Other templates may supply their own role labels.</li>
          <li>Choose <strong>Apply settings</strong>. Check the page dimensions, printed role and border. Use <strong>Save All</strong>, then <kbd>Ctrl+P</kbd> to check the saved page.</li>
        </ol>
        <h2>Reuse defaults</h2>
        <p><strong>Save defaults</strong> remembers the role, name, company, revision and orientation for new projects on this PC. <strong>Use defaults</strong> fills empty fields in the current form. Review the result before applying. Existing text stays in place, so clear an old name first if you intend to replace it.</p>
        <h2>Update more than one sheet</h2>
        <p>Choose the <strong>All</strong> controls only for settings that every sheet should share. The MB Letter border applies across the project. If paper sizes differ, check every page before applying the same size to all of them. Review each sheet in the PDF afterward.</p>
        <aside><strong>Auto-apply paper changes</strong> covers size and orientation. Use <strong>Apply settings</strong> for title text and cross-sheet changes. If the sheet or border changed while you were editing, choose <strong>Reset</strong> and review the current settings again.</aside>
      `, "Templates and defaults"),
      page("migration", "Continue an existing design",
        "Inspect a source document, save a separate copy or convert a complete project into linked KiCad files.",
        "import migrate migration conversion PrjPcb PcbDoc SchDoc DNP alternate variant build assembly source format native copy limitations linked export", `
        <h2>Choose the starting point</h2>
        <p>For a native KiCad design, <a href="#projects">open the project directly</a>. For an imported design, preserve a complete source copy first. Include the project index, sheet hierarchy, PCB, libraries, templates, variants and output settings. Keep dated netlists, bills of materials, placements, layer plots and drill files for comparison.</p>
        <ol>
          <li>Use <strong>Open project</strong> on the local <code>.PrjPcb</code>. Type part of a filename in <strong>Filter project</strong>, select a sheet or PCB under <strong>Source Documents</strong> and check the selected path. <strong>Clear</strong> brings back the full list. Selecting a variant in the tree shows information. Choose the build during conversion. You can also open a supported binary <code>.SchDoc</code> or <code>.PcbDoc</code> on its own.</li>
          <li>For a separate source-format project, use the copy command in the project list. <strong>Copy indexed project</strong> keeps the original index and supported listed files. <strong>Copy design files only</strong> creates a new basic index. It leaves original variants and output jobs behind.</li>
          <li>For linked editing, use the complete project conversion below. <strong>Save as KiCad</strong> inside a single document exports that document only. It can include unsaved edits but loses project context.</li>
        </ol>
        <h2>Inspect a binary document</h2>
        <p>Use <kbd>Ctrl+F</kbd> to search the records. Clear <strong>Editable only</strong> to include read-only shapes. Choose a copper layer. Toggle <strong>Pours</strong> for stored copper and <strong>Boundaries</strong> for design contours. Click a pad or region to check the net, side, location, holes and any reported omissions.</p>
        <p>On an eligible unlocked record, choose <strong>Edit properties → Apply</strong>. Review the preview and use <strong>Save As</strong> with a new name and the original extension. Supported changes include selected text, widths and limited pad or via settings. Moving one track endpoint can leave its neighbours disconnected. Check the copy in the originating editor, refill and rerun design checks.</p>
        <aside class="warning"><strong>Direct save replaces the active file.</strong> Preserve the verified sibling backup. To recover, copy the backup under a fresh name ending in the original document extension. Compare that copy before replacing anything. The 2D preview can omit bodies, layers or template detail.</aside>
        <h2>Convert a linked project</h2>
        <ol>
          <li>Return to the original project list. Under <strong>Variants</strong>, click a build once to preview its omitted parts. To find which builds leave out a component, enter its designator in the project filter. Selecting a search result only previews it.</li>
          <li>Choose <strong>Use this build</strong>, double-click the variant or press <kbd>Enter</kbd> on the tree row. The bold row and <strong>Export build</strong> menu show the selection for <strong>Save project as KiCad</strong>. You can also use the menu directly. Choose <strong>Base design</strong> to keep the original parts and paste.</li>
          <li>Review the omitted parts, the decision to keep or omit their paste and any <strong>Assembly only</strong> restriction. Resolve missing or ambiguous builds in Altium before converting a specific assembly. Opening a source sheet or saving a native copy leaves the source project’s variant selection alone.</li>
          <li>Choose <strong>Save project as KiCad…</strong> and a new folder. Keep both library tables, local parts, the worksheet and any <code>Design.kicad_dru</code> together.</li>
          <li>Read <code>Review.txt</code> and <code>Rules.html</code>. Identify unmapped rules, missing models and ambiguous unit links. Open the new <code>Design.kicad_pro</code>. Confirm the folder when several projects use this file name.</li>
          <li>Preview <a href="#update-pcb">Update PCB</a> before editing. Stop on unexpected additions, replacements or net changes. Compare part numbers and pad maps against the independent records even when the proposal is empty.</li>
        </ol>
        <h2>Check the converted revision</h2>
        <p>Keep one export untouched. On a second copy, run <a href="#checks">ERC and DRC with schematic parity</a> before and after <a href="#zones">Repour</a>. Compare the board stack, profile, drill locations, copper, mask, paste and legends against the original plots. Review the selected assembly, pickup centres and model orientation separately. Rebuild the output settings explicitly.</p>
        <p>Check do-not-populate flags on both documents. A <code>_VC_NoPaste</code> footprint can suppress stencil openings while retaining copper and mask. To refit the part, restore the original footprint and clear both flags or convert the base design again. Regenerate and inspect the stencil layers.</p>
      `, "Import and migration")
    ]},
    { name: "Schematic", icon: "wire", pages: [
      page("components", "Find and place components",
        "Search the library panel, choose the right package and place one symbol or gate on your sheet.",
        "components parts library symbol footprint favorites favourite SamacSys catalog login sign in online remember pin mapping model placement vendor search missing component", `
        <h2>Choose a library</h2>
        <ol>
          <li>Open <strong>Schematic → Components</strong>. Use <strong>KiCad</strong> for standard symbols, <strong>Imported</strong> for loader-installed packages or <strong>Other</strong> for project libraries and power ports. Choose <strong>All libraries…</strong> for the full symbol chooser.</li>
          <li>Search by part name. Use the arrow keys to compare results. Check the library name when two symbols share a name.</li>
          <li>Review <strong>Symbol</strong>, <strong>Footprint</strong> and <strong>3D</strong>. The symbol defines electrical pins. The footprint defines the copper pads and holes. The model represents the physical body. A missing model can leave the part out of a render.</li>
          <li>For a multi-unit symbol, select a gate and check <strong>Place Unit</strong>. Press <kbd>Enter</kbd> or double-click a result. Click the sheet to place the symbol. Press <kbd>Esc</kbd> to cancel or stop repeating.</li>
        </ol>
        <h2>Replace a component</h2>
        <p>Select one symbol and choose <strong>Replace Component…</strong> in Properties. For a package change on the board, select its footprint and use <strong>Replace Footprint…</strong>. You can also start in <strong>Edit</strong>. Check which references the dialog will change.</p>
        <p>If the symbol pin comparison shows a difference, use <strong>Go Back</strong> and compare the pin functions and package with the datasheet. Even when pin numbers match, confirm the replacement’s ratings, orientation, land pattern and connected nets. Update both documents, then run ERC and DRC.</p>
        <p>A standalone footprint opens in the footprint editor. To create a linked part, place a symbol and assign its footprint before <a href="#update-pcb">updating the board</a>.</p>
        <h2 id="samacsys">Search SamacSys</h2>
        <ol>
          <li>Select <strong>SamacSys → Online catalog</strong>. Type the complete manufacturer part number and press <kbd>Enter</kbd>. Typing alone leaves the search local. Online searches and model requests contact the supplier.</li>
          <li>Sign in within the panel if asked. Use <strong>Register / reset</strong> for the supplier account page. Leave <strong>Remember me on this PC</strong> off on a shared Windows account.</li>
          <li>Press <kbd>↓</kbd> to enter the list. Check the maker and part number including suffixes. A search for <code>555</code> can return connectors as well as timers. Review the available previews and <strong>Part info</strong>.</li>
          <li>Choose <strong>Add to Design</strong> or press <kbd>Enter</kbd> on the row. Check the placement preview and click on the sheet. <kbd>Esc</kbd> cancels placement. Editing the search text clears the previous selection.</li>
        </ol>
        <p>Choose <strong>All saved SamacSys parts</strong> from the dropdown to reuse local packages offline. A mismatched maker, part number or unmapped pad needs review. Use <a href="#libraries">a checked local package</a> if the catalog cannot supply a correct match.</p>
        <aside>Remembered access is shared by compatible ViaCraft builds on this Windows account. Use <strong>Account → Sign out</strong> to remove it. Sign out of the supplier website separately. With remembering off, closing the schematic editor ends the session.</aside>
        <h2>Keep frequently used parts at hand</h2>
        <p>Click the star beside Search to save or remove the selected part. Open the star tab to see favourites or choose <strong>Most used on this sheet</strong>. Use <strong>Refresh</strong> after editing. A favourite can be unavailable when a project substitutes a different library with the same nickname.</p>
      `, "Components and SamacSys"),
      page("libraries", "Import and edit libraries",
        "Add trusted component files and confirm the symbol, land pattern and model belong to the same package.",
        "local offline download library import zip component .pretty kicad_mod kicad_sym SchLib PcbLib EPW STEP model path duplicate conflict data sheet", `
        <h2>Load a local package</h2>
        <ol>
          <li>In Schematic, choose <strong>MB Import → Import / Web…</strong>. For a browser download, wait for the file to finish and select <strong>Refresh</strong>. <strong>Filter local filenames</strong> searches the list on this PC.</li>
          <li>Choose <strong>Import selected</strong>, <strong>Browse files…</strong> or <strong>Open .pretty…</strong>. You can also paste a local package path in the Components search box and press <kbd>Enter</kbd>.</li>
          <li>Leave <strong>Place after ZIP import</strong> off while checking unfamiliar data. When enabled, an unambiguous native pair with matching pin and pad numbers can attach to the cursor. Click to place it or press <kbd>Esc</kbd>.</li>
        </ol>
        <p>Use a native component ZIP, <code>.kicad_sym</code>, <code>.kicad_mod</code> or <code>.pretty</code> folder. For supported single-part <code>.SchLib</code> and <code>.PcbLib</code> pairs, choose the matching file when prompted. An EPW alone contains lookup information. Request a single-part package if the loader cannot distinguish variants.</p>
        <h2>Verify the installed part</h2>
        <ul>
          <li>Compare every pin number and function with the manufacturer’s package drawing, including hidden supply pins and exposed pads. The same numbers can appear on different package variants.</li>
          <li>Check pad sizes, pitch, holes, pin 1 and viewing side. Every numbered pad in a paired import needs copper. Keep purely mechanical holes and stencil apertures unnumbered.</li>
          <li>Open the 3D preview. Rotate the part and check its body, pin 1 and seating plane. Check linked datasheets separately, especially local files that were absent from the package.</li>
        </ul>
        <h2>Edit an installed copy</h2>
        <p>Choose <strong>Components → Imported → All imports</strong>. Search by part number, value, footprint, library or an active-sheet reference such as <code>R2</code>. For a part you haven’t placed yet, combine words from the saved library fields. You can use the source name and a package together to narrow the list.</p>
        <p>Two libraries can use the same symbol name. Compare the part number, value and footprint under each result. Check the library name on the right and confirm the preview. A footprint-only import has no symbol to edit.</p>
        <p>Choose <strong>Edit symbol</strong> or <strong>Edit footprint</strong>. Save in that library editor, return to Components and choose <strong>Refresh</strong>. A library change affects that profile. Update placed symbols and footprints separately, inspect changes on a copy and run <a href="#checks">ERC and DRC</a>.</p>
        <h2>Resolve a conflict</h2>
        <p>Finish other imports first. If the loader reports local edits, preserve the installed library. Give a copy of the source ZIP a different prefix such as <code>Review_</code> and import it under a separate nickname for comparison. For a table warning, check the exact nickname, path, format and enabled state in both library tables.</p>
        <aside class="warning">After an interrupted import, preserve any <code>.mb-import-</code> folders and table backups. Check both registrations. Copying an older table over a newer one can lose unrelated edits.</aside>
      `, "Import and edit libraries"),
      page("schematic", "Draw a schematic",
        "Turn placed symbols into electrical connections. Use wires, labels and ports with the scope you intend.",
        "schematic wire wiring add part label net junction connection power port pin no connect ERC annotation sheet hierarchy sync ports", `
        <h2>Connect two pins</h2>
        <ol>
          <li>Place two <a href="#components">symbols</a> on the sheet. On a practice design, use a resistor and a capacitor. Give each a value. Keep the pin ends on the drawing grid.</li>
          <li>Choose <strong>Wire</strong> or press <kbd>Ctrl+W</kbd> on the idle canvas. Click a resistor pin endpoint. Move toward a capacitor pin. Use <kbd>Space</kbd> to reverse the bend and click to fix a corner if needed.</li>
          <li>Click the capacitor pin endpoint to finish. Press <kbd>Esc</kbd> to leave the tool. To join a branch, end it on the existing wire and check its junction. Use <strong>Junction</strong> for an intended intersection.</li>
          <li>Choose <strong>Net Label</strong>, enter <code>OUT</code> and place the anchor on the connected wire. Select the symbol and check that the expected pin shows the net. Two isolated parts still need the rest of their circuit.</li>
        </ol>
        <h2>Choose the right label</h2>
        <table><thead><tr><th>Command</th><th>Where the name connects</th></tr></thead><tbody>
          <tr><td>Net Label</td><td>Within this sheet instance.</td></tr>
          <tr><td>Port</td><td>A child sheet’s hierarchical label. Pair it with a parent Sheet Entry.</td></tr>
          <tr><td>Global</td><td>Across the project. Use distinct names for nets that must stay separate.</td></tr>
          <tr><td>Power Port</td><td>A global supply name with power-input semantics. The name determines the electrical rail.</td></tr>
        </tbody></table>
        <p>For a power port, press <kbd>Tab</kbd> during placement. Check the name, style and visibility. Press <kbd>Enter</kbd> to accept, then click the pin or wire. Changing the graphic leaves the name intact. A power port alone supplies no modelled voltage.</p>
        <h2>Connect a child sheet</h2>
        <ol>
          <li>Use <strong>Sheet</strong> on the parent page and assign the child name and file. Open the child using <strong>Navigator</strong>.</li>
          <li>Place a <strong>Port</strong> on the child signal. In the parent, add a <strong>Sheet Entry</strong> with the matching name and connect the wire. Check spelling and case.</li>
          <li>Choose <strong>Sync Ports</strong> and review each proposed change. Right-click a single sheet pin or matching label and choose <strong>Follow Port</strong>. Repeat to return.</li>
        </ol>
        <p>If the jump is ambiguous, check for duplicate labels, a disconnected endpoint or a repeated sheet. Check buses, variable names and mid-wire attachments manually. Use <strong>Net Navigator</strong>, enter the name and press <kbd>Enter</kbd>. The page number in brackets identifies the instance.</p>
        <h2>Read pin status</h2>
        <p>In the selected symbol’s <strong>Pins</strong> list, <strong>[Open]</strong> means a pin has no detected local connection. <strong>[NC]</strong> indicates a deliberate no-connect marker. <strong>[Check NC]</strong> flags a possible conflict. <strong>[Unresolved]</strong> means the connection could not be confirmed.</p>
        <p>Inspect the actual pin and wire before adding a marker. Use <strong>ERC</strong> to check for conflicts, then <a href="#update-pcb">annotate and review the PCB update</a>.</p>
      `, "Wires, labels and sheets"),
      page("update-pcb", "Update the PCB from the schematic",
        "Give each part an identity, assign its footprint and review the proposed board changes before applying them.",
        "F8 ECO engineering change review schematic synchronization update board annotate assign footprint relink by reference missing duplicate parts", `
        <h2>Prepare the schematic</h2>
        <ol>
          <li>Choose <strong>Tools → Annotate Schematic</strong>. Give unnumbered parts unique references such as <code>R1</code>. Preserve existing references on an established design unless you have reviewed the renumbering.</li>
          <li>Open <strong>Tools → Assign Footprints</strong>. Select each physical part, match its package and pin count, and apply the assignments. Select a single symbol in Properties to review its footprint or model.</li>
          <li>Run <strong>ERC</strong>. Check unresolved pins and intentional exclusions, then save the schematic.</li>
        </ol>
        <h2>Review the proposal</h2>
        <ol>
          <li>Choose <strong>Update PCB</strong> or press <kbd>F8</kbd>. On the PCB you can also use <strong>Design → Import Changes from Schematic</strong>. Check the destination and options. Look for removals, new footprints, reference changes and reassigned nets.</li>
          <li>Choose <strong>Validate Changes</strong>. Read the whole proposal. A new copy of the routed Timer555 example should have zero changes. A first board update on a blank project should list your new footprints.</li>
          <li>If a listed addition is already on the board, stop. Check its reference, sheet, package, location and pin map. Only try <strong>Re-link by reference</strong> on a copy where those references identify the same parts. Validate again after changing options.</li>
          <li>When every change is intended, choose <strong>Execute Changes</strong>. Read the final report for extra cleanup. Close the review to <a href="#placement">place new footprints</a>.</li>
        </ol>
        <aside class="warning"><strong>Execution applies the whole reviewed proposal.</strong> There is no separate approval for each row. If a library is still loading, wait and validate again. An unavailable footprint needs a corrected library entry. The project’s library takes priority over a global library with the same nickname.</aside>
        <h2>Check the result</h2>
        <p>Review placement and reroute any affected connections. Choose <strong>Repour</strong>, save the board and run <a href="#checks">DRC with schematic parity</a>. Use <strong>Inspect → Check parts</strong> for saved differences in values, footprint links and population flags.</p>
      `, "Update PCB")
    ]},
    { name: "PCB layout", icon: "board", pages: [
      { ...(window.VCBoard || {
        title: "Board shape", summary: "Define the outside edge of a PCB before placing parts and copper.",
        keywords: "outline edge cuts perimeter cutout",
        body: `<h2>Set the board boundary</h2>
          <p>Open the PCB in Layout. Choose <strong>Board Outline</strong> on the layer strip. This is <code>Edge.Cuts</code> in the board file. For a new rectangular board, use the drawing rectangle tool on that layer and click opposite corners. Do not overlap an existing outline.</p>
          <h2>Verify the profile</h2>
          <p>Check the dimensions and close any gaps. Press <kbd>3</kbd> to inspect the edge in 3D. Return with <kbd>2</kbd>, repour zones, save the board and <a href="#checks">run DRC</a>. Compare the plotted profile against the intended dimensions.</p>`
      }), id: "board-shape", label: "Board shape" },
      page("layers", "Layers, stackup and 3D",
        "Change the working layer, control what is visible and inspect the board from either side.",
        "PCB view single active layer change stack-up board setup thickness material cross section F.Cu B.Cu routing side copper mask paste dots snap grid 3D flip layer tabs shell drawing sheet", `
        <h2>Pick a working layer</h2>
        <ol>
          <li>Click the idle PCB canvas and press <kbd>2</kbd> for <strong>Layout</strong>. Choose a layer on the bottom strip. Scroll the strip or use its arrows for the remaining tabs.</li>
          <li>To step through enabled copper layers, hold <kbd>Ctrl+Shift</kbd> and turn the wheel over the idle layout. During a route use <a href="#routing/via">the via command</a> instead.</li>
          <li>Open <strong>View Configuration → Layers</strong> for visibility. Check the active tab before drawing. More than one layer can be visible.</li>
        </ol>
        <table><thead><tr><th>Layer</th><th>Use</th></tr></thead><tbody>
          <tr><td>Top Layer and Bottom Layer</td><td><code>F.Cu</code> and <code>B.Cu</code> are the outer copper faces.</td></tr>
          <tr><td>Mid-Layer</td><td>Inner copper, when enabled. Check the actual stack order and intended net.</td></tr>
          <tr><td>Overlay</td><td>Printed legends, part identifiers and polarity marks.</td></tr>
          <tr><td>Mask and Paste</td><td>Solder mask openings and stencil apertures. Review each face separately.</td></tr>
          <tr><td>Board Outline</td><td><code>Edge.Cuts</code> defines the <a href="#board-shape">finished profile and cutouts</a>.</td></tr>
        </tbody></table>
        <h2>Inspect the stack</h2>
        <p>Press <kbd>4</kbd> for <strong>Stackup</strong>. Read copper order and listed dielectric layers. In Layout, choose <strong>Design → Layer Stack Manager</strong> for the physical stack or <strong>Design → Manage Board Layers</strong> for the enabled layers. Verify the specified thicknesses and materials against the board requirements. Colour alone does not tell you a layer’s purpose.</p>
        <p>Under <strong>View Configuration → Objects</strong> turn the drawing sheet on if you need its frame. Open <strong>View → Grid and Units</strong> for unit and grid commands. With nothing selected, use <strong>Properties → General</strong> to choose a snap grid. Visible Grid changes the appearance of dots, lines and crosses. The spacing you see can change with zoom while snap stays fixed.</p>
        <h2>Check the other side in 3D</h2>
        <ol>
          <li>Press <kbd>3</kbd> and click a model to select its footprint. Check the reference, orientation, model count and clearance to the board edge. Return to Layout with <kbd>2</kbd>.</li>
          <li>Press <kbd>Ctrl+F</kbd> over an idle board view to flip the viewing side. Stackup reverses, Layout mirrors and 3D turns over. Press the shortcut again to return. The footprint side stays unchanged.</li>
          <li>Use the finish menu for a different display colour. Choose <strong>Viewer colors</strong> for your usual settings. <strong>Fast motion</strong> favours responsive movement. <strong>Smooth edges</strong> adjusts smoothing during movement.</li>
        </ol>
        <p>If a model is absent, inspect its footprint’s 3D link. Confirm the matching file exists and check its orientation. Save and refresh any <a href="#solidcraft">linked case</a> or model export that depends on it.</p>
      `),
      page("placement", "Place and edit footprints",
        "Move parts by reference, rotate them and check exactly which objects a property change will affect.",
        "placement footprint edit move rotate numeric position coordinate X Y grid flip side drag selection filter lock component pick place mixed all properties", `
        <h2>Place a linked 3D body</h2>
        <p>Keep a copy of the STEP, STP or WRL model in the project folder, choose <strong>Place → 3D Body</strong> and select the file. Click the desired origin. Check the drawing marker in Layout and the model orientation in 3D. The new mechanical footprint has a MECH reference and is excluded from assembly lists. Keep the model file with the project.</p>
        <p>To turn a mechanical perimeter into a physical board edge, use <a href="#board-shape">Design → Board Shape</a>.</p>
        <h2>Place new parts</h2>
        <ol>
          <li>After <a href="#update-pcb">Update PCB</a>, close the review. Click to place the incoming footprints in a clear area. Check the <a href="#board-shape">board edge</a> and <a href="#layers">snap grid</a> before final placement.</li>
          <li>Open <strong>Nets → Components</strong> and type a reference. Press <kbd>Enter</kbd> to fit the footprint. Select its body and verify the reference in <strong>Properties</strong>.</li>
          <li>Press <kbd>M</kbd>, move the footprint, then click to place. In Layout, <kbd>R</kbd> rotates counterclockwise and <kbd>Shift+R</kbd> rotates clockwise. For an exact offset use <kbd>Shift+M</kbd> and confirm the units.</li>
          <li>Use <strong>Change Side / Flip</strong> or <kbd>F</kbd> on a selected footprint only when the part belongs on the opposite face. Inspect pin 1, text and mating direction in both Layout and 3D.</li>
        </ol>
        <p>Check fixed connectors, mounting holes and enclosure openings first. Use <strong>Display</strong> for courtyard and fabrication outlines. Check overhangs and tall parts in the <a href="#solidcraft">case</a>.</p>
        <h2>Align footprints or change the origin</h2>
        <p>Select the intended objects and open <strong>Edit → Align and Distribute</strong>. Choose the edge, centre or spacing command that matches the drawing. Check positions and keepouts afterward. <strong>Edit → Move</strong> also provides exact movement, rotation and locks.</p>
        <p>Use <strong>Edit → Origin</strong> to set or reset a grid origin or the drill and placement origin. Check which one the current operation uses before entering coordinates. Confirm the same output origin when producing <a href="#plots">Gerbers and drills</a>.</p>
        <h2>Control selection</h2>
        <p>In <strong>Selection Filter</strong>, enable the object type you want. If a track keeps winning, temporarily leave Pads enabled by itself. Restore the other types afterward. <strong>All On</strong> and <strong>All Off</strong> leave the locked-item setting alone. A separate <a href="#filter">PCB Filter</a> can also restrict picking.</p>
        <h2>Change one field across a selection</h2>
        <ol>
          <li>Select objects, open <strong>Properties</strong> and use the type list to target only the intended class. A mixed value means the selected objects differ.</li>
          <li>Search by field name or displayed value. Check the selection count. Type the replacement and press <kbd>Enter</kbd>. Use <kbd>Esc</kbd> to cancel before leaving the field.</li>
          <li>Click the canvas before using <kbd>Ctrl+Z</kbd> to undo a board edit. Inspect any affected copper, repour zones and rerun <a href="#checks">DRC</a> before saving the revision.</li>
        </ol>
      `, "Placement and editing"),
      page("pads", "Inspect pads and testpoints",
        "Read a pad stack, check what a coordinate edit will move and review mask and paste openings.",
        "fiducial global local alignment optical test point probe pad via size templates saved dimensions round hole annular ring properties stack electrical type mask tented stencil paste aperture margin expansion coverage test point probe hole diameter drill override sides", `
        <h2>Place a standalone pad</h2>
        <ol>
          <li>Choose <strong>Place → Pad</strong>. Pick a top or bottom surface pad, or a plated through hole.</li>
          <li>Set the net and pad diameter. For a through hole, also enter a drill diameter and check the annular ring. Enable paste on a surface pad only if it needs a stencil opening.</li>
          <li>Click on the board to place it or press <kbd>Esc</kbd> to discard it. Check the side, net, drill and mask. Run DRC before exporting.</li>
        </ol>
        <p>ViaCraft saves the new pad in a board-only footprint with a TP reference. It stays out of the BOM and placement list. For a part that belongs in the schematic, use <a href="#update-pcb">Update PCB</a> instead.</p>
        <h2>Place a test point or fiducial</h2>
        <p>Start with a closed board outline. Pick a clear spot with room for the whole mask opening, including the space around a cutout.</p>
        <ol>
          <li>Choose <strong>Place → Test Point</strong> for an exposed probe pad. Choose a side or plated through-hole and select the net to probe. A net name alone does not connect a probe to a trace.</li>
          <li>For an optical target choose <strong>Place → Fiducial</strong>. Choose a side and <strong>Global</strong> or <strong>Local</strong>. These are independent board marks. If you move a nearby component, check the local mark again.</li>
          <li>Enter copper and mask <em>diameters</em> in mm. The mask number is the full opening, not the expansion per edge. For example, 1.2 mm copper under a 2.4 mm mask opening leaves 0.6 mm on each side. Confirm the numbers with your assembler.</li>
          <li>To reuse these dimensions, enter a name and click <strong>Save size</strong>. Pick that name from <strong>Template</strong> in another project. Confirm the side, net or mark type each time. Choose <strong>Place</strong> and click on the board. <kbd>Esc</kbd> cancels placement.</li>
        </ol>
        <p>The new TP or FID stays out of the BOM and placement rows and has no paste. A fiducial carries a keepout for tracks, vias and zone fills on its own face. Placement checks the window against the board edge, nearby copper and available courtyards. Refill zones, run DRC, check copper, mask and paste plots on both faces and confirm probe or camera access. The editor cannot see missing courtyards, fixture hardware or your assembler’s camera field.</p>
        <h2>Select one pad</h2>
        <ol>
          <li>In Layout, click a pad away from the connected track. Use the <a href="#placement">selection filter</a> if needed. Press <kbd>F11</kbd> to show Properties.</li>
          <li>Read <strong>Net Information</strong>. Confirm the reference, pad number and net. Click the reference to select the entire footprint. A routed length summed over branches does not give point-to-point delay.</li>
          <li>Expand <strong>Pad Stack → Show preview</strong>. Inspect each relevant copper layer, hole and shape. <strong>All properties…</strong> opens the extended grid. <strong>Pad options…</strong> opens the full editor.</li>
        </ol>
        <aside class="warning"><strong>Check the movement target.</strong> X and Y use the display origin. With free pad movement disabled, editing those coordinates moves the parent component. The temporary lock in this panel is separate from the board’s footprint lock.</aside>
        <h2>Save and reuse pad or via sizes</h2>
        <ol>
          <li>Select one pad and click <strong>Template</strong> in Properties. For a through via, choose <strong>Templates</strong>. The picker starts with the selected dimensions in millimetres.</li>
          <li>Enter the copper size and, for drilled items, the finished hole size. Type a short name and choose <strong>Save size</strong>. This saves the size on this PC and leaves the board alone.</li>
          <li>In this project or another one, select a matching item and pick the saved name. Compare the numbers, then click <strong>Apply size</strong>. <strong>Done</strong> closes the picker. Use <kbd>Ctrl</kbd> + <kbd>Z</kbd> to undo an edit.</li>
        </ol>
        <p>For example, you can reuse the same rectangular pad dimensions on the top and bottom of a board. The target keeps its side, shape, net, position and local mask and paste settings. Changes to a saved board pad do not update its library footprint.</p>
        <p>Use this for ordinary surface pads with a mask opening, round-drilled plated pads and through vias. The picker separates pad shapes and does not resize optical marks, test points, non-plated holes or complex stacks. It checks dimensions and applicable drill, ring and mask limits. Run DRC and check the component drawing and actual plots for clearance and assembly fit.</p>
        <h2>Change a mask or paste opening</h2>
        <ol>
          <li>Expand <strong>Solder</strong> or <strong>Paste</strong>. Note the inherited value and the layer faces. Clear the override to inherit again. Entering zero makes an explicit override.</li>
          <li>Check expansion per edge. For example, on a rectangle with no fixed margin, −5% per edge leaves 90% of each dimension and 81% of the area. Use <strong>Area left (%)</strong> on eligible rectangles to specify area directly.</li>
          <li>Press <kbd>Enter</kbd> to apply. Check the actual front and back plots. A local numeric margin applies to both faces. A custom opening can remain open even if its anchor closes.</li>
        </ol>
        <h2>Check probe access</h2>
        <p>Under <strong>Testpoint</strong>, <strong>Linked</strong> means the fabrication checkboxes share a single saved property. Assembly flags can read <strong>N/A</strong>. Check mask exposure independently, including tented openings. A copper testpoint marking alone leaves physical probe access unverified. Review the mask artwork, surrounding components and assembled clearance.</p>
      `, "Pads and testpoints"),
      page("routing", "Route tracks and vias",
        "Start a track on a pad, set its width during routing and carry the same net to another layer.",
        "PCB routing tracks traces vias change width interactive route bend45 corners line clearance via size layer pair differential pairs obstacles shove", `
        <h2>Route one connection</h2>
        <ol>
          <li>Open a practice copy that has an unrouted connection. In PCB Layout, select the working copper layer. Use <strong>Nets → Details</strong> to identify the two pads and check that their nets match.</li>
          <li>Choose <strong>Route</strong> or press <kbd>Ctrl+W</kbd> on the idle board. Start at the first pad. Check the active net, layer, class, width and clearance in <strong>Interactive Routing</strong>.</li>
          <li>Move toward the destination. Click to fix bends. Press <kbd>Space</kbd> to reverse the bend or <kbd>Backspace</kbd> to walk a single-track route back one segment.</li>
          <li>Finish on the other pad. Leave the tool with <kbd>Esc</kbd>. Inspect the saved geometry and remaining connection lines. Repour any zones and <a href="#checks">run DRC</a>.</li>
        </ol>
        <aside>For the two-sheet practice project with six footprints and two open connections, try <strong>U1 pad 1 → U3 pad 1</strong>. Confirm the net on both pads first. The Timer555 example already has its tracks.</aside>
        <h2>Set a width while routing</h2>
        <p>Press <kbd>Tab</kbd> to pause. Enter an explicit unit, such as <code>0.42 mm</code> or <code>12 mil</code>, or choose an available <strong>Min</strong>, <strong>Preferred</strong> or <strong>Max</strong>. These example entries demonstrate syntax. Choose a width that fits the design and its <a href="#rules">rules</a>.</p>
        <p>Press <kbd>Enter</kbd> to apply. An invalid width keeps the route paused. <kbd>Esc</kbd> or <kbd>Tab</kbd> drops the pending value and resumes. Check earlier segments separately. <kbd>Shift+W</kbd> opens width choices on a single route.</p>
        <h2 id="via">Change layers with a via</h2>
        <ol>
          <li>Check the intended layer pair. Route to the proposed transition point and inspect nearby pads, traces and planes throughout the via span.</li>
          <li>Use <kbd>Shift+V</kbd> for via size choices on a single track. Press <kbd>V</kbd> during routing to attach a through via. Click the intended location and confirm the new working layer before continuing.</li>
          <li>Finish the connection. Check the via’s net, drill and lands. After repour, verify its actual copper contact. For an independent via use <strong>Via</strong> from the idle board and verify its assigned net separately.</li>
        </ol>
        <h2>Control bends and collisions</h2>
        <p>During a route, <kbd>Ctrl+W</kbd> toggles the clearance overlay. Use <kbd>Shift+R</kbd> to cycle obstacle handling or open <strong>Routing Options</strong>. Check nearby copper whenever shove moves an existing route.</p>
        <p>On a single track, <kbd>Shift+Space</kbd> cycles 45°, rounded 45°, 90°, rounded 90° and eligible Any Angle. Any Angle uses collision highlighting. It can be unavailable. For a recognised differential pair, choose <strong>Pair</strong>, confirm both nets and review width, gap and skew. Pair routing has its own corner and undo behaviour.</p>
      `, "Tracks and vias"),
      page("zones", "Create and refill copper zones",
        "Give a polygon a net and inspect the copper that remains after applying clearances and connection rules.",
        "copper zone pour repour fill polygon GND ground plane void isolation islands thermal relief spokes hatch", `
        <h2>Draw a copper polygon</h2>
        <ol>
          <li>Confirm the <a href="#board-shape">board outline</a> is closed. Choose the intended copper layer in <strong>Layout</strong> and select <strong>Zone</strong> or press <kbd>P</kbd> then <kbd>P</kbd> on the idle canvas.</li>
          <li>Click the first corner. In zone properties, confirm the layer and choose the intended net, for example <code>GND</code> for a ground pour. Review clearance, minimum width, priority, pad connection and thermal relief settings.</li>
          <li>Accept the properties and click the remaining corners. Finish at the first point or double-click the final point. Leave the drawing tool. Choose <strong>Repour</strong> to recalculate zone fills.</li>
        </ol>
        <p>Open <strong>Tools → Polygon Pours</strong> to manage zones, change their priority or refill them. After changing priority, check any overlap where a different zone might now take precedence.</p>
        <h2>Inspect the fill</h2>
        <p>Use the filled display to look for isolated islands, narrow paths, cutouts and missing thermal spokes. Switch to outline display to see the design boundary. Inspect both the assigned layer and any crossing connections on other layers. Use <a href="#filter">Nets</a> to pick a pad or via and check the corresponding contact in the filled copper.</p>
        <p>Save the board, run <a href="#checks">DRC with zone refill</a> and inspect the unconnected list. Check the actual <a href="#plots">copper plot</a> after the last fill. Matching net names alone cannot establish physical contact.</p>
        <h2>Refill an imported board</h2>
        <aside class="warning">Preserve the initial imported fill before using Repour. A different rule set can change clearances, corners, thermals and drill openings. Refill a second copy, then use <a href="#inspect">Compare PCB</a> and compare the plotted artwork on every layer.</aside>
      `, "Copper zones and pours"),
      page("filter", "Find nets and use PCB Filter",
        "Locate a component, isolate the copper you need and return to ordinary selection without losing your query.",
        "nets inspector filter find component trace highlight F12 expression query Builder mask dim clear select deselect escape GND search", `
        <h2>Follow a net or component</h2>
        <p>Choose <strong>PCB → Nets</strong>. Click a net or type its name and press <kbd>Enter</kbd>. Hold <kbd>Ctrl</kbd> while clicking to add more. Enable <strong>Zoom</strong> to fit highlighted copper. Turn on <strong>Details</strong> to locate individual pads, tracks and vias.</p>
        <p>Enter <code>U1</code> to locate a component. An exact net wins a name collision. Choose <strong>Components</strong> to search only references, values and footprints. An exact reference takes priority over an exact value. Click a row to centre the part or double-click to fit it.</p>
        <h2 id="timer555">Find five ground pads on Timer555</h2>
        <ol>
          <li>Open the <a href="#start">44 mm timer example</a> and choose <strong>Back to PCB</strong>. Press <kbd>F12</kbd> for <strong>PCB Filter</strong>. Choose <strong>Clear</strong> to start with no restrictions.</li>
          <li>Enter <code>InNet('GND')</code> and check <strong>Pads</strong> under <strong>On net</strong>. Choose <strong>Apply all</strong>. Expect five ground pads on the unchanged example.</li>
          <li>Press <kbd>Esc</kbd> on the idle board to release the matches. Select the U1 footprint. Enter <code>IsPad AND InNet('GND')</code> and choose <strong>Apply selected</strong>. One ground pad should remain.</li>
          <li>Use <strong>Deselect</strong> to keep the expression, layers and zoom. Press <kbd>Enter</kbd> in the query box to run again. Choose <strong>Clear</strong> for a fresh filter.</li>
        </ol>
        <h2>Build a query</h2>
        <p>Choose <strong>Builder</strong>, select fields and values and join them with AND, OR or NOT. Review the preview. <strong>Apply</strong> returns the expression to PCB Filter. Press <kbd>Enter</kbd> there to use it. <strong>Examples</strong> offers starting points.</p>
        <table><thead><tr><th>Query</th><th>Result</th></tr></thead><tbody>
          <tr><td><code>IsComponent AND ref:U*</code></td><td>References starting with U</td></tr>
          <tr><td><code>InComponent('J1') AND pad:3</code></td><td>Pad 3 of J1</td></tr>
          <tr><td><code>(IsTrack OR IsVia) AND InNet('GND')</code></td><td>Ground tracks and vias</td></tr>
          <tr><td><code>IsTrack AND OnLayer('Top Layer')</code></td><td>Top copper tracks</td></tr>
          <tr><td><code>IsPad AND NOT IsSelected</code></td><td>Pads outside the current selection</td></tr>
        </tbody></table>
        <p>Type cells combine with OR. Each chosen layer, type group and query restricts the final result. An empty group includes all its options. Layer search leaves earlier choices checked. Use <strong>All layers</strong> to remove that restriction. A through-hole pad can appear on both faces.</p>
        <h2>Control highlighting and selection</h2>
        <p><strong>Normal</strong> brightens matches. <strong>Dim</strong> darkens the rest. <strong>Mask</strong> greys the rest. <strong>Pick matches only</strong> restricts clicks. <strong>Select</strong> changes the actual selection. Turn off <strong>Replace</strong> to add to it. Including hidden objects can select things you cannot see.</p>
        <p><kbd>F12</kbd> hides the panel and leaves the filter active. <strong>Clear</strong> can restore the prior selection and zoom if unchanged. Invalid or empty results leave the previous view intact. After editing the board, reapply the filter and check the count. A filter creates no design rule.</p>
      `, "Nets and PCB Filter")
    ]},
    { name: "Verification", icon: "check", pages: [
      page("rules", "Set up PCB rules",
        "Set the board limits first. Add targeted constraints for specific nets, layers and objects, then check their scope.",
        "DRC design rules constraints wizard custom query clearance track width min max preferred reorder net class priorities solder mask", `
        <h2>Set a track width for a net</h2>
        <ol>
          <li>In the PCB editor, open <strong>Design → Rules</strong>. Check <strong>Design → Design Constraints</strong> for baseline clearances, track and via sizes, length tuning, custom rules and violation severity. Review <strong>Design → Net Classes</strong> for the applicable class. Use values appropriate to the electrical design and fabrication process.</li>
          <li>Choose <strong>Routing → Routing width</strong>. Select an existing rule or choose a type under <strong>New constraint</strong> and select <strong>Create rule</strong>. Give the rule a recognisable name.</li>
          <li>Select the net and layer. If <strong>Custom Query</strong> appears, read the existing target first. Choosing <strong>Any</strong> can broaden the rule to unrelated nets.</li>
          <li>Enter <strong>Minimum</strong>, <strong>Preferred</strong> and <strong>Maximum</strong>. A practice range could use 0.35, 0.50 and 0.60 mm. Include <code>mm</code>, <code>mil</code> or <code>in</code> if needed. Blank means unspecified.</li>
          <li>Choose <strong>Show Matches</strong>. Check the intended tracks and a different net. Select <strong>Save rules</strong> and run a <a href="#checks">fresh DRC</a>.</li>
        </ol>
        <h2>Control overlapping rules</h2>
        <p>The last matching width rule wins. Finish any edit and clear the search. Select a width rule and move it with the arrows or drag it into place. Save the order. Confirm the checker uses the intended limit on a matching track and leaves the other net’s limit intact.</p>
        <p><strong>Show Matches</strong> identifies objects in scope. Use the checker to find violations. If a rules file changed in another editor, reopen the project before changing it again.</p>
        <h2>Use a wizard or a custom expression</h2>
        <p>Under <strong>Design → Rules</strong>, choose <strong>Rule wizard…</strong>. You can enter a rule name and leave severity at <strong>Default</strong> or set it to <strong>Error</strong> or <strong>Warning</strong>. For a single net, pick <strong>Track width range</strong>, enter minimum and maximum widths in millimetres and check the net. Copper clearance, copper to board edge and via diameter can also target nets before routing. Copper clearance applies if either object is on a selected net. For a routed pair, select both members. Routed length and delay are different measurements.</p>
        <p>For a supply net, select <strong>Copper clearance</strong>. Choose one or more exact net names and enter the minimum edge gap to other copper. Check the generated rule, refill pours and run DRC. Check each side of the boundary with a known passing and failing example. Pad copper is included. Set component-body or courtyard spacing separately.</p>
        <p>Filtering keeps checked nets selected. Watch the hidden count or use <strong>Clear nets</strong> to start over. Choose <strong>Review rule</strong> to inspect the generated condition, then <strong>Save rules</strong> and run DRC. For practice on a copy, a 0.40 mm minimum should flag a 0.32 mm track on the chosen net.</p>
        <h2>Route a differential pair</h2>
        <ol>
          <li>In <strong>Design → Rules → Rule wizard</strong>, select <strong>Differential pair profile</strong>. Check one net, choose <strong>Add mate</strong> and confirm both names. Use a recognized pair such as <code>DATA_P</code> and <code>DATA_N</code>. If the mate is missing, check the net names on the PCB.</li>
          <li>Enter the minimum, preferred and maximum track width and edge gap in millimetres. Use the values for your fabricator’s stackup. Optionally limit length per member, skew between members and uncoupled length. Leave unused limits blank. A zero skew limit requests equal lengths.</li>
          <li>Choose <strong>Review rule</strong>, check the selected nets and <strong>Save rules</strong>. In <strong>Route → Route Differential Pair</strong>, use rule-based dimensions. Start on a pad and finish on the matching pad at the other end. Inspect both tracks, then run DRC.</li>
        </ol>
        <p>Check pad clearance separately. For example, 0.20 mm tracks with a 0.20 mm gap have centres 0.40 mm apart. If both pads are 0.22 mm wide, they leave only 0.18 mm between them.</p>
        <p>Gap violations can count toward the uncoupled allowance. A short breakout within that allowance may have no gap marker. Check the breakout and the independent copper clearance rule. Matching length alone cannot establish equal delay or controlled impedance.</p>
        <h2>Edit a custom rule</h2>
        <p>For mixed constraints, use <strong>Custom → Custom rule</strong>. Keep related width and clearance clauses together. Edit <strong>Rule source</strong>, choose <strong>Check Syntax</strong>, correct any highlighted line and repeat <strong>Show Matches</strong>. Use the complete source for repeated names or expressions the form cannot represent.</p>
        <aside class="warning"><strong>Review inherited exceptions.</strong> Compare older <code>.kicad_dru</code> files with a known good revision. Lines starting with <code>#</code> are comments. An active <code>(severity ignore)</code> can suppress a check. Inspect the actual saved file and any imported rules before relying on the result.</aside>
      `, "PCB rules"),
      page("checks", "Run ERC and DRC",
        "Review the schematic for electrical conflicts, then check the board’s geometry, open connections and agreement with the schematic.",
        "verification electrical rules check violations errors report DRC ERC unconnected parity refill inspect exclusions markers errors HTML JSON test", `
        <h2>Run an electrical rules check</h2>
        <ol>
          <li>Open the root schematic. Verify the active project and save your work. Select <strong>ERC</strong> in the command row and run the check.</li>
          <li>Open each finding to locate its pins and sheet. Inspect power inputs without a driver, competing outputs and wires that stop short. Check repeated-sheet page numbers.</li>
          <li>Confirm <a href="#schematic">no-connect markers</a> are intentional. Resolve conflicts in the drawing or library, rerun ERC and save. If connections changed, <a href="#update-pcb">update the board</a> before comparing it.</li>
        </ol>
        <h2>Check the board</h2>
        <ol>
          <li>Open Layout. Check that the intended <a href="#rules">rules</a> load. For an imported design, keep the original fill separately before recalculating copper.</li>
          <li>Choose <strong>Design → Design Rules Checker</strong> or <strong>DRC</strong>. The top <strong>Save + DRC</strong> command saves the open project documents first and opens the checker if the save succeeds. Select <strong>Refill all zones before performing DRC</strong> and <strong>Test for parity between PCB and schematic</strong> on the working copy.</li>
          <li>Choose <strong>Run DRC</strong>. Review violations, unconnected items and schematic parity separately. Include warnings and inspect excluded items and ignored checks.</li>
          <li>Inspect every affected layer at each location. Correct the design or the rule after checking the intended requirement. Save and rerun after edits. A previous report can remain on disk after a failed check.</li>
        </ol>
        <h2>Find one issue and save the evidence</h2>
        <p>Use the severity dropdown in the checker to see just errors, warnings or exclusions. Close the checker, then open <strong>Panels → PCB Violations</strong>. Search by message or net and click a result to centre the board on it. In the search box, press <kbd>Enter</kbd> to locate a match or <kbd>F3</kbd> to step through matches. The panel shows up to 1,000 board markers at once. Narrow the filter to see more. After edits, use <strong>Run DRC</strong> to reopen the checker and start another check. An empty panel alone does not establish a pass.</p>
        <p>Use <strong>Type</strong> or <strong>Rule</strong> to narrow the results. Press <kbd>Ctrl+F</kbd> inside results and enter a net or reference. <kbd>F3</kbd> goes forward and <kbd>Shift+F3</kbd> goes back. <strong>Matches only</strong> hides unrelated rows. <strong>Reset</strong> restores the list. <strong>Save report</strong> keeps the complete check.</p>
        <p>For saved files, choose <strong>Save All → Print &amp; Export</strong> and run the relevant report. Keep the full HTML and JSON together. Use <strong>Inspect → Open export…</strong> for the JSON. Inspect reads a previously generated report. Rerun checks if the board, rules or schematic have changed.</p>
        <aside>A clean result covers the checks that actually ran. Confirm component functions, mechanical fit, return paths, manufacturing limits and plotted output separately.</aside>
      `, "ERC and DRC"),
      page("trace-current", "Check trace width and temperature",
        "Find the narrowest part of a saved net, estimate voltage drop and see which sections need a closer look.",
        "reports board analysis current amperage conductor heat hot spot trace routing thermal IPC-2221 temperature resistance voltage drop copper weight oz loss clearance return paths plane split gaps annulus via stitching impedance protel netlist", `
        <h2>Try a trace in your browser</h2>
        <p>What happens when the same current goes through a narrower trace? Try this 8 mm outer-layer example at 25 °C ambient. The target is 35 °C, a rise of 10 °C. Nothing connects to a project.</p>
        <div class="trace-demo" data-trace-demo>
          <div class="trace-picture">
            <svg viewBox="0 0 480 112" role="img" aria-label="An eight millimetre trace between two pads. The trace changes width with the slider.">
              <defs>
                <pattern id="trace-dot" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#425976"/></pattern>
                <linearGradient id="trace-copper" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffdaa5"/><stop offset=".5" stop-color="#ebae6a"/><stop offset="1" stop-color="#c57a4a"/></linearGradient>
              </defs>
              <path fill="url(#trace-dot)" d="M0 0h480v112H0z"/>
              <g fill="none" stroke="#97b5cc" stroke-width="1.2"><path d="M96 24v12M384 24v12M96 30H208M272 30H384"/></g>
              <text x="240" y="36" text-anchor="middle" font-size="17" fill="#dceeff">8 mm</text>
              <path id="trace-strip" d="M96 70H384" stroke="#80d9c7" stroke-width="11.52"/>
              <g fill="url(#trace-copper)" stroke="#fbe3b7" stroke-width="1.4"><rect x="49" y="43" rx="9" width="47" height="54"/><rect x="384" y="43" rx="9" width="47" height="54"/></g>
            </svg>
            <output id="trace-verdict" role="status" aria-live="polite"></output>
          </div>
          <div class="trace-inputs">
            <label for="trace-amps">Load <b id="trace-current-value"></b><input id="trace-amps" type="range" min="0.1" max="4" step="0.1" value="1.7"></label>
            <label for="trace-width">Width <b id="trace-width-value"></b><input id="trace-width" type="range" min="0.1" max="1.5" step="0.01" value="0.32"></label>
            <label for="trace-thickness">Finished copper<select id="trace-thickness"><option value="18">18 µm</option><option value="35" selected>35 µm</option><option value="70">70 µm</option></select></label>
          </div>
          <div class="trace-metrics">
            <div>Copper temperature<strong id="trace-temp"></strong></div>
            <div>Drop at 25 °C<strong id="trace-drop"></strong></div>
            <div>Target width<strong id="trace-target"></strong></div>
          </div>
          <div class="trace-actions"><button type="button" id="trace-apply">Try target width</button><button type="button" id="trace-reset">Reset example</button></div>
        </div>
        <p>The example uses the legacy IPC-2221 trace equation and a copper resistance estimate. It rounds the target width <em>up</em> to the nearest 0.01 mm slider step. An estimate above 100 °C rise is outside the screen. The editor shows finer width increments.</p>
        <aside>These are estimates for a single isolated trace. Cooling, copper planes, nearby heat sources and return paths can change the actual temperature. Verify the layout, finished dimensions and temperature under load before using a current rating.</aside>
        <h2>Check a net in ViaCraft</h2>
        <p>In the current Windows development build, choose <strong>Save All</strong> and open <strong>Reports → Board Analysis → Current and Heat</strong> in PCB Layout. You can also open <strong>AI connections → Board analysis</strong> without connecting an AI client. Earlier beta builds may have fewer options.</p>
        <ol>
          <li>Enter the exact net name, the current you expect and the ambient temperature. To find a name, choose <strong>Connections</strong> and double-click a connected pad.</li>
          <li>Enter either <strong>Allowed rise</strong> or <strong>Max copper</strong>. Filling one clears the other.</li>
          <li>Leave both copper inputs blank to read the saved stack. Entering either thickness in µm or weight in oz overrides <em>all</em> layers. A nominal ounce uses 34.8 µm. Prefer the fabricator’s finished thickness. Use width loss and thickness loss for the tolerances you want to test.</li>
          <li>Choose <strong>Run check</strong>. The saved PCB identifier helps you spot revision changes. Look at the narrowest trace, the number over target and any sections outside the model. A narrow inner trace can behave differently from an equally wide outer one.</li>
          <li>Click a trace in the map or select a row to locate it. Amber marks a section over target. Grey means an estimate is unavailable. Clear <strong>Show board edges</strong> to zoom to the displayed traces. Use <strong>Next</strong> for additional rows.</li>
        </ol>
        <p>The map shows only the current page and supported board edge graphics. It cannot confirm a closed outline. Each section is evaluated at the full load. ViaCraft only sums trace loss for a simple chain it can identify. If it withholds the total, check for branches, pads, vias, overlaps or zones. Never add the rows of a branched net as though all traces were in series.</p>
        <h2>Review the return path</h2>
        <p>Use <strong>Reports → Board Analysis → Stitching Vias</strong> for a quick distance check. It finds nearby reference vias by name and layer span. Use <strong>Return Paths</strong> to also check local contact with the saved copper fills.</p>
        <ol>
          <li>Refill the zones and choose <strong>Save All</strong>. In <strong>Layer stack</strong>, confirm the signal layers and which copper actually provides the return on each side of the transition.</li>
          <li>Open <strong>Reports → Board Analysis → Return Paths</strong>. Enter the exact signal and reference nets. Match each signal layer to its own reference plane. The initial four-layer example assumes F.Cu over In1.Cu and B.Cu over In2.Cu. Change the names to match your design.</li>
          <li>Enter the maximum centre-to-centre stitch distance and the minimum gap between the trace edge and the fill edge. Use your design requirements. Click <strong>Run check</strong> and select a row.</li>
          <li>The two maps show the same location. Green is the saved reference fill. Gold shows the signal, and a dashed line projects a track onto the other plane. On a via row the blue ring marks the nearest candidate and mint marks a via touching both fills. Read the distances for candidates beyond the map. Clear <strong>Show plane maps</strong> to give the table more room.</li>
        </ol>
        <p><strong>Crosses fill edge</strong> can indicate a slot, split or normal clearance around a via. Turn on <strong>Separate round signal via voids</strong> and run again. The second check sets aside isolated circular openings centred on supported through vias of that signal. A <strong>Via void only</strong> row still shows the original copper on the maps. Other openings remain in the check.</p>
        <p><strong>Touches both fills</strong> means the saved via rings overlap copper on the selected layers. A closer via may touch just one. Check arcs, flagged islands, pad openings and alternate paths manually. Run DRC and verify the return reaches the intended source. The geometry check cannot prove signal integrity or a low-impedance return.</p>
        <p>Use <strong>Impedance</strong> for an outer-layer estimate with your fabricator’s dielectric thickness and Dk. Enter a positive gap and a differential target for a pair. Leaving the target blank uses 50 Ω for a single trace or 100 Ω for a pair. Confirm the geometry with the fabricator and run <a href="#checks">design checks</a> before export.</p>
        <h2>Save a Protel netlist</h2>
        <p>Choose <strong>Reports → Board Analysis → Protel Netlist</strong>. Select <strong>Review netlist</strong> and check the counts. Use <strong>Save Protel netlist</strong> with a new filename. If the PCB changes, review it again. A <code>.net</code> file describes component and pin connections. It contains no PCB layout or fabrication artwork.</p>
      `, "Trace current and heat"),
      page("inspect", "Inspect saved designs",
        "Read the last saved files and compare an earlier PCB with the current revision.",
        "compare changes revisions board diff differences net search parity missing inspected saved check parts pads nets model Inspect saved zone fills", `
        <h2>Check a part or net</h2>
        <ol>
          <li>Choose <strong>Save All</strong>. Open <strong>Inspect</strong> and confirm the project. Unsaved changes in the editor are outside this view.</li>
          <li>Enter a reference such as <code>J1</code>. Check the numbered pad assignments, local mask and paste settings and listed model names. Use <strong>Find nets</strong> for saved connections.</li>
          <li>Choose <strong>Check parts</strong>. Review missing or duplicate references, differing values, footprint links and do-not-populate flags across the linked sheets. Compare the part and package with its source drawing independently.</li>
        </ol>
        <p>To highlight an object on the open PCB, use <a href="#filter">Nets → Details</a>. To check the editor’s current unsaved selection with a connected tool, review <a href="#mcp">live access</a> first.</p>
        <h2>Compare two board revisions</h2>
        <ol>
          <li>Keep an unchanged copy of the earlier board. Save the current project and choose <strong>Inspect → Compare PCB…</strong>. Select the earlier <code>.kicad_pcb</code>.</li>
          <li>Read changes from the selected reference toward the active project. Use <strong>Next</strong> and <strong>Previous</strong> through all pages. Restart if either file changes during review.</li>
          <li>Compare placements, pad assignments, holes, tracks, vias, outlines and local overrides. A moved track may appear as a removal and an addition.</li>
          <li>Read review notices for both files, including unmeasured groups, omitted shapes or missing fills. Identify unexpected changes before continuing.</li>
        </ol>
        <h2>Interpret saved fill changes</h2>
        <p>Under <strong>Saved zone fills</strong>, compare area added and removed on each layer and net. Bounds locate the change. A net reassignment can add and remove the same area. A different starting vertex can change a record without changing the plotted copper.</p>
        <p>Area measurements cover supported stored zone paths. Pads and tracks can occupy the same space. Refill a copy, compare again and inspect the <a href="#plots">final artwork</a>. Matching files leave physical continuity and model accuracy to be checked.</p>
      `, "Inspect and compare")
    ]},
    { name: "Simulation and 3D", icon: "signal", pages: [
      page("simulation", "Simulate a circuit",
        "Run a built-in example or simulate selected parts from the active schematic using the local solver.",
        "simulation simulate circuit ngspice SPICE AC response DC sweep Fourier FFT model parameters outputs transient current filter R C Step analysis waveform graph", `
        <h2>Start with a test circuit</h2>
        <p>Choose <strong>Simulation → Test circuits → AC low-pass filter</strong>. Selecting an example starts a run. Change a parameter and choose <strong>Run circuit</strong>. Compare the curve. <strong>Defaults</strong> restores the example and runs it again. These tests leave your project unchanged.</p>
        <p>Try the DC sweep for a divider, a loaded transformer for coupling, or the tone and Class D examples for waveforms. The ideal models omit real effects such as transformer saturation or switching loss.</p>
        <h2>Run a step on ProbeRC</h2>
        <ol>
          <li>From Projects, choose <strong>Try ProbeRC</strong>. Open <strong>Simulation → Schematic</strong>. In <strong>Choose parts</strong>, select R1 and C1, then <strong>Use selection</strong>. Check the displayed values are 10 kΩ and 100 nF.</li>
          <li>Choose <strong>Step response</strong>. Set a 3.3 V drive on <code>IN</code> relative to <code>GND</code>. Measure <code>OUT</code> for 5 ms. Choose <strong>Run simulation</strong>.</li>
          <li>Check the output curve in <strong>Results</strong>. The ideal circuit has a time constant of 1 ms and should reach about 3.28 V after 5 ms. If it differs, check the drive, units, selected parts and overrides.</li>
        </ol>
        <h2>Set up your own sheet</h2>
        <p>Use <strong>Choose parts</strong> to search the whole active sheet. Select up to 64 unique references including loads. Check <strong>Exclusions</strong> for missing models, unconnected pins and omitted devices. Set a return net, drive and measurement. A power symbol labels a net. Add or select a voltage source for the simulation.</p>
        <p>Select <strong>DC operating point</strong> for a steady result, <strong>DC voltage sweep</strong> for changing supply voltage, or <strong>AC frequency response</strong> for small signals around a bias point. Set the start and stop values for a sweep. Exclude transient-only sources from those sweeps. Choose <strong>Refresh</strong> after a sheet change.</p>
        <h2>Edit a model without changing the BOM</h2>
        <ol>
          <li>Choose the part beside <strong>Model parameters</strong>. Enter a simulation value such as <code>22k</code> or <code>100nF</code>. Clear a simple override to use the schematic value again.</li>
          <li>For a black box, choose <strong>Voltage gain</strong>, <strong>Transfer curve</strong> or <strong>Expression</strong>. Map each pin to its role, mark omitted pins and record the source and operating conditions.</li>
          <li>Choose <strong>Apply to symbol</strong> and rerun. The model changes in memory. Undo in the schematic if needed or choose <strong>Save All</strong> to keep it. An override replaces a custom field binding, so use Undo to restore that binding.</li>
        </ol>
        <h2>Read the plots</h2>
        <p>Use <strong>Results → Probe</strong> to select a voltage. On an AC run, choose gain or phase. For a driven analysis, enable <strong>Drive current in Results</strong> before running, then select the entry beginning with <code>I(</code>. Hover over the AC curve for input impedance where available. <strong>Copy samples</strong> preserves the underlying phase angles.</p>
        <p>For a separate simulator, choose <strong>Advanced SPICE window</strong> and check that its models and analysis are set up. Treat each plot as a prediction under specified conditions. Check real loading, limits and tolerances separately.</p>
      `, "Circuit simulation"),
      page("lab", "Virtual Lab and sensor traces",
        "Compare an on-time reading with a missed deadline, then drive a schematic from a scene or your own readings.",
        "Virtual Lab sensor trace ProbeRC timing deadline frame missed reading CSV camera ToF lid ray delay 3D environment firmware indicator", `
        <h2 id="proberc">Miss a reading by 1 ms</h2>
        <ol>
          <li>Choose <strong>Projects → Try ProbeRC</strong>, then <strong>Simulation → Schematic → Sensor trace</strong>. Start with the original R1 and C1 values.</li>
          <li>Select <strong>On time</strong>, check the drive waveform and choose <strong>Run trace</strong>. Read <code>OUT</code> at marker A, 315 ms. It should be above 3.29 V.</li>
          <li>Repeat with <strong>1 ms late</strong>. At the same time, expect less than 0.01 V. Both runs finish high. Comparing the last point alone would miss the interruption.</li>
        </ol>
        <p>The fourth reading meets its deadline at 305 ms. At 306 ms it is late, so the example controller lowers its command. The circuit responds to that command.</p>
        <h2>Explore a 3D scene</h2>
        <p>Open <strong>Virtual Lab</strong> in Simulation. In <strong>3D environment</strong>, drag the parcel, select a frame and use <strong>Delay this frame</strong>. Compare the range map, camera and indicator decisions. Click a camera pixel to locate its distance zone. Change the light and compare the image with the same geometry.</p>
        <p>In the off-centre lid example, switch between <strong>With lid</strong> and <strong>Without lid</strong>. Use <strong>Lid clearance → 3D section</strong>, select a blocked ray and turn on <strong>Solo ray</strong>. Drag to see where it crosses the rim. This experiment leaves the saved case unchanged.</p>
        <h2>Drive the active schematic</h2>
        <p>Open <strong>3D environment → Circuit response → Drive a schematic</strong>. Choose <strong>Current scene</strong> or <strong>Sensor CSV</strong>. For a CSV, use one row per frame in order. The fourth row below is the late reading.</p>
        <pre><code>arrival_ms,range_mm,valid
0,100,1
100,100,1
200,100,1
306,100,1
400,100,1
500,100,1</code></pre>
        <p>Use the exact header, 1–32 rows, plain ASCII and at most 4 KiB. Arrival times are absolute milliseconds from the start. A missing reading keeps its row with an empty range and a zero flag, such as <code>300,,0</code>.</p>
        <ol>
          <li>Set a 100 ms period, 5 ms tolerance and 200 mm near limit. Choose <strong>Confirmed</strong> with two readings for each state. Try changing 306 to 305 to compare the boundary.</li>
          <li>Choose <strong>Use ProbeRC</strong> and inspect the source preview. Use <strong>Copy schematic request</strong> or <strong>Save request</strong>.</li>
          <li>Return to the intended active sheet. In <strong>Sensor trace</strong>, paste and select <strong>Check sheet</strong> or use <strong>Open JSON</strong>. Confirm parts, drive and return before <strong>Run trace</strong>.</li>
        </ol>
        <aside>The browser models an example scene and controller. It cannot verify a connected sheet, actual lens, hardware or firmware timing. Use <a href="#solidcraft/opening">saved lid geometry</a> for a separate clearance check.</aside>
      `, "Virtual Lab"),
      page("solidcraft", "Build a PCB assembly in SolidCraft",
        "Start with the saved PCB, build parts around it and check each revision. The enclosure is optional.",
        "SolidCraft assembly rectangular part box mounting bracket review mechanical case enclosure linked update refresh lid slot alignment clearance overlap opening sensor tray wall position ZIP model .sc 3D offset sketch planes floor ceiling F1 return MCP", `
        <h2>Build around a saved board</h2>
        <ol>
          <li>Check your <a href="#board-shape">closed outline</a>, component models and thickness. Choose <strong>Save All</strong> and press <kbd>5</kbd> or choose <strong>SolidCraft</strong>.</li>
          <li>The Windows development build opens a linked assembly automatically. A new link starts with just the board and its modeled parts. You can build brackets and other parts around it. Clear <strong>Options → Open PCB on entry</strong> if you prefer <strong>Start PCB assembly</strong> or <strong>Edit here</strong>.</li>
          <li>Save the assembly in SolidCraft before changing the PCB. Press <kbd>F1</kbd> in docked SolidCraft or click <strong>F1 Return</strong> to restore your previous page. <strong>Back to PCB</strong> goes straight to the board. Both keep the assembly open.</li>
          <li>With <strong>Auto-update after PCB saves</strong> on, saving a board change creates a separate revision. Check placement and fit again.</li>
        </ol>
        <p>For a ready-made case, choose <strong>Add enclosure</strong>, set the clearance and wall thickness, then choose <strong>Create enclosure</strong>. To sketch your own floor and lid, start with the linked PCB alone.</p>
        <h2>Start fresh with the same PCB</h2>
        <p>Save the assembly. In <strong>5 SolidCraft → Options</strong>, choose <strong>Start fresh with PCB...</strong> and confirm <strong>Start PCB-only revision</strong>. Your board, modeled components and placement stay linked. The previous revision keeps the case and custom parts. To cancel, choose <strong>Keep current assembly</strong>. If a refresh is due, reattach and choose <strong>Refresh PCB</strong> first.</p>
        <h2>Sketch a custom enclosure</h2>
        <ol>
          <li>In a PCB-only assembly, click <strong>Sketch planes</strong> beside <strong>Add enclosure</strong> in ViaCraft. If Options is open, use the <strong>Sketch planes</strong> section there. Enter a vertical gap such as 1.25 mm and click <strong>Add sketch planes</strong>. Look in SolidCraft’s <strong>Browser → Construction</strong> for <strong>Case floor</strong> and <strong>Case ceiling</strong>.</li>
          <li>Keep the root assembly active. Choose <strong>New Sketch</strong>, select <strong>Case floor</strong> and draw a closed outline with the side clearance you want. Choose <strong>Finish Sketch → Extrude → New Body</strong>. Extrude away from the board. Use <strong>Case ceiling</strong> for the lid.</li>
          <li>Save the assembly before changing the PCB. Both planes stay fixed relative to the XY origin. Check the new floor and ceiling gaps after each update. Zero means contact with the plane. Negative means a modeled part extends past it. Check missing models, mounts, walls and connector openings separately.</li>
        </ol>
        <h2>Build an enclosure with MCP</h2>
        <p>For automatic updates in ViaCraft, create the linked assembly and optional tray first. A trusted live ViaCraft MCP client can inspect the saved model, refresh the link, tune tray dimensions and add rectangular parts. Review proposed changes before applying them.</p>
        <p>SolidCraft’s native MCP can also start a separate editable design from a saved PCB. Ask it to import the board with models, check the bounds, make a tray and lid, save a new <code>.sc</code> file and verify the link on reopen. Keep the PCB and models with the design. Standalone designs use SolidCraft’s link updates.</p>
        <h2>Add a mounting rail</h2>
        <p>In a PCB assembly without a generated tray, save your work in SolidCraft. Open <strong>Options → New rectangular part</strong>. Name the part <code>LeftRail</code>. Enter the minimum X, Y and Z coordinates in the assembly, then the length along X, width along Y and height along Z. All six values use millimetres.</p>
        <p>Choose <strong>Add part</strong>. If prompted, review and accept the proposed change. Open <strong>Parameters</strong> in SolidCraft to adjust <code>LeftRailLength</code>, <code>LeftRailWidth</code> or <code>LeftRailHeight</code>. Check for interference with components and connectors. The name must start with a letter. Use letters, digits and underscores, up to 32 characters.</p>
        <p>To make a matching rail, select <strong>Reuse saved dimensions</strong> above the name and pick <code>LeftRail</code>. Enter a new name and corner. Check the three sizes and choose <strong>Add part</strong>. You can adjust each rail independently. This copies dimensions only. The list uses saved values that match the part’s bounds in the current assembly.</p>
        <p>To change the colors of both editors, choose <strong>Theme</strong> at the bottom of ViaCraft. SolidCraft follows the change while it runs here. Your usual standalone SolidCraft theme stays separate.</p>
        <h2>Start with a tray and lid</h2>
        <p>Choose <strong>Add enclosure</strong> in the assembly. Enter clearance per side and wall thickness in millimetres or select a preset. Check the outer dimensions and choose <strong>Create enclosure</strong>.</p>
        <p><strong>Fit view</strong> frames the model. <strong>Fit to PCB</strong> makes a new revision that sizes the case to the saved board and modeled parts. Check the displayed board size first. An unexpectedly tiny PCB may have been drawn in the wrong units.</p>
        <p>In <strong>Options</strong>, use <strong>Center case on PCB</strong> to keep the case size, or turn on <strong>Resize case with PCB</strong> to resize a generated case after PCB saves. Leave this off for a fixed enclosure. Choose <strong>Show gaps</strong> to see the six clearances. You can change the clearance, wall thickness and lid lift with <strong>Apply dimensions</strong>.</p>
        <p>Automatic resizing is limited to generated cases without custom edits. Use <strong>View options</strong> for wireframe and the compact ribbon.</p>
        <h2>Start without a PCB</h2>
        <p>Close the linked editor and choose <strong>Options → Open without PCB</strong> to work independently. Save and close that design before starting a linked assembly. From Projects, <strong>Mechanical model</strong> can create a new <code>.sc</code> file or open a trusted existing design separately.</p>
        <h2>Find or move the editable assembly</h2>
        <p>New assemblies live beside the project in <code>&lt;project&gt;.SolidCraft</code>. Choose <strong>Options → Files and tools → Revision folder</strong> to see the active model and its PCB copy. <strong>Choose assembly folder</strong> copies the current revision to another location for future saves. <strong>Save with project</strong> takes it back. Previous revisions stay in place.</p>
        <p><strong>Detach editor</strong> pauses automatic updates. <strong>Reattach SolidCraft</strong> brings it back. Closing ViaCraft closes the editor it opened, even if detached. Save pending edits or cancel to keep working.</p>
        <p>If your PCB changed while you edited dimensions, choose <strong>Refresh and review edits</strong>. Check the preview, then choose <strong>Apply dimensions</strong> or <strong>Create enclosure</strong>.</p>
        <h2>Refresh after a board change</h2>
        <p>With <strong>Auto-update after PCB saves</strong> enabled, save the board and wait for the new revision. If a case edit is pending, finish and save that first. Choose <strong>Close editor</strong>, then <strong>Refresh PCB</strong> as needed. Refresh manually after a model-only change.</p>
        <p>If prompted, open <strong>Review changes</strong> in the Options panel. Choose <strong>Cancel review</strong> to keep the existing revision while checking the details. Check mounts, connectors, openings, moved bodies and ambiguous references. Choose <strong>Accept and update</strong> only when the revision is correct. Recheck the result in <strong>Revision folder → Mechanical.txt</strong>. Updates do not automatically retarget cutouts.</p>
        <h2>Interpret the clearance values</h2>
        <p>Try <strong>Projects → Try enclosure fit</strong> with 44 mm, then 47 mm. The case stays fixed. The right gap changes from +1.5 mm to −1.5 mm. A negative number means the assembly extends past a nominal cavity boundary. Zero means contact. Check the lid, floor and all four walls.</p>
        <p>A connector can extend through a deliberate opening. A support inside the case can collide even with positive wall gaps. Check solid overlaps and any omitted bodies. Missing models, meshes and tolerances need separate review.</p>
        <h2 id="opening">Check a sensor opening</h2>
        <ol>
          <li>On a supported standard tray with a rectangular PCB and one or two aligned rectangular openings, set <code>Lift</code> to zero. Save the case and board, close the case editor and refresh.</li>
          <li>Choose <strong>Options → Files and tools → Lid clearance</strong>. Select the intended opening, top-side sensor reference, lens height and offset from the footprint origin before rotation. Use board X right and Y down.</li>
          <li>Enter field of view and allowable shift, confirm the closed lid and upward sensor, then choose <strong>Check opening</strong>. A dot clears all sampled shifts. A diamond risks the rim. A cross is blocked at the current position.</li>
          <li>Use <strong>Copy dimensions → Open Virtual Lab</strong> and paste in Lid clearance to try another opening. The lab uses lens-to-opening offsets with Y up. Its 64 rays sample geometry only.</li>
        </ol>
        <p>For an independent snapshot save the assembly, choose <strong>Close editor</strong>, then use <strong>Options → Save ZIP</strong> and extract the entire archive on restore. For a working link on another PC, use <a href="#travel">Prepare travel ZIP</a>.</p>
      `, "SolidCraft enclosures")
    ]},
    { name: "Output and sharing", icon: "output", pages: [
      page("print", "Print and export a saved design",
        "Review schematic pages, assembly drawings, copper and legend PDFs, images or a 3D model before writing a new set of files.",
        "print page Ctrl P PDF image render PNG EPS STEP GLB model export finish preview preset assembly plot view mirror combined filenames", `
        <h2>Preview or print the active document</h2>
        <ol>
          <li>Finish edits and <a href="#zones">repour</a> if needed. Choose <strong>Save All</strong>. On Schematic or PCB, press <kbd>Ctrl+P</kbd> or choose <strong>Print</strong> beside Save All.</li>
          <li>Check each page. The schematic preview includes the sheets. The default PCB assembly preview shows top, bottom and isometric views. Wait for the complete document.</li>
          <li>Choose <strong>Save PDF</strong> for a copy or <strong>Print</strong> for the printer dialog. Check paper size and orientation. Preview zoom leaves the document scale unchanged. For precise vector printing, use the saved PDF in a suitable reader.</li>
        </ol>
        <h2>Export a set of documents</h2>
        <ol>
          <li>Open <strong>Print &amp; Export → Combined export</strong>. Check the documents you need. For a trusted local JSON preset, use <strong>Load preset → Preview from preset</strong> and review the selected output.</li>
          <li>For assembly pages use <strong>Choose views and page order</strong>. Select views in order. <strong>Review</strong> restores the three standard views. For one render, choose an angle or enter a custom rotation.</li>
          <li>Use the filename menu and page controls to inspect all finished items. Check for missing models. Wait for the print-quality version to replace the quick preview. Choose <strong>Export selected</strong> and select a local destination.</li>
        </ol>
        <table><thead><tr><th>Output</th><th>What to open</th></tr></thead><tbody>
          <tr><td>Schematic</td><td><code>schematic.pdf</code> with all sheets.</td></tr>
          <tr><td>PCB layers</td><td><code>board-top.pdf</code> and <code>board-bottom.pdf</code>. Page 1 shows copper and page 2 the legend. The bottom view is mirrored.</td></tr>
          <tr><td>Assembly views</td><td><code>board-review.pdf</code> with the chosen sequence.</td></tr>
          <tr><td>Single view</td><td>A landscape PDF and a transparent PNG. The checkerboard is only in the preview.</td></tr>
        </tbody></table>
        <aside>The layer PDFs fit the sheet for viewing. Use <a href="#plots">fabrication plots and drills</a> for actual board geometry.</aside>
        <h2>Export a STEP or GLB assembly</h2>
        <p>In <strong>Print &amp; Export</strong>, choose <strong>STEP</strong> for mechanical CAD or <strong>GLB</strong> for a viewer. Select a finish, inspect the generated preview, then choose <strong>Export</strong>. Check the opened file for missing parts. If STEP cannot use a mesh-only part, provide its solid model or deliberately choose <strong>Board only (no components)</strong>.</p>
        <p>Presentation finishes change model colours. They cannot establish actual plating or validate fit. Check mechanical geometry separately in <a href="#solidcraft">SolidCraft</a>.</p>
        <h2>Find a previous export</h2>
        <p>Choose <strong>Open folder</strong> after export. In Projects, use <strong>Exports</strong> beside a recent project for dated folders saved next to it. A custom destination may sit elsewhere. The latest folder can contain a failed export. Dates alone cannot establish freshness. Save, refresh and regenerate after model, linked-sheet or template changes.</p>
      `, "Print, PDF and 3D export"),
      page("plots", "Prepare fabrication files",
        "Plot copper, mask, legends and the profile. Add drill and assembly data from the same saved revision.",
        "make a board PCB production manufacturing gerber gerbers pcb plot files machine fabrication DFM BOM bill of materials Excellon drill PTH NPTH IPC-D-356 assembly pick and place centroid positions CSV stencil compare fabrication CAM overlay ZIP raw nominal holes", `
        <h2>Choose the revision and layer set</h2>
        <p>Confirm the board revision, physical stack, variant, units and origin expected by the fabricator and assembler. Finish <a href="#update-pcb">Update PCB</a>, inspect the <a href="#board-shape">closed outline</a>, repour, save and <a href="#checks">run ERC and DRC</a>. Resolve any unexplained errors, warnings, exclusions or conversion gaps before relying on the output.</p>
        <h2>Compare a saved board with issued files</h2>
        <ol>
          <li>Choose <strong>Reports → Compare Manufacturing Outputs</strong> on the PCB tab, or <strong>Print &amp; Export → Compare manufacturing outputs</strong>. Use <strong>Issued</strong> for the reference ZIP or folder. A ZIP can contain subfolders. A folder uses its top level only.</li>
          <li>Under <strong>Current</strong>, select the new set or choose <strong>Plot PCB</strong>. Plot PCB writes a fresh, dated folder beside the saved project. It uses the saved zone fills and plot origin, all copper layers, both masks, paste and legends, the outline and separate metric drill programs. It includes a <code>Board.d356</code> electrical netlist for separate review. Repour and save before plotting. Keep one revision in each set.</li>
          <li>To compare assembly coordinates, include a metric placement CSV in the issued set and check <strong>Placement review</strong> before choosing <strong>Plot PCB</strong>. This option requires a saved drill/place origin. It checks the native footprint positions on both sides, skips parts marked DNP or excluded from placement, and calculates the midpoint between the outermost pad centres. The file <code>Board-pickup-review.csv</code> is for comparison only. Confirm the actual pickup point and rotation with your assembler.</li>
          <li>Choose <strong>Compare</strong>. Select a layer. Orange marks artwork found only in the issued set and cyan marks artwork found only in the current set. Switch between <strong>Overlay</strong>, <strong>Changes</strong>, <strong>Issued</strong> and <strong>Current</strong>. Choose <strong>Next</strong> to centre a marked difference, scroll to zoom, drag to pan and choose <strong>Fit</strong> to reset.</li>
          <li>On a copper layer, choose <strong>Outside NPTH</strong> to look beyond matching non-plated drill circles and slots. <strong>Next</strong> zooms to a change and shows which set contains the copper, its area and a point inside it. Step through up to 512 changes, largest first. Switch to <strong>Overlay</strong> to inspect the same location on both raw plots. The table always reports the raw differences.</li>
          <li>If this view is missing, check the file roles, polarity and non-plated drill programs. The projection uses nominal XY geometry. Confirm the drill span and finished hole tolerances on the drawing.</li>
          <li>If <strong>Board profile</strong> says <strong>Pen differs</strong>, check both plot widths. The centreline controls the intended outline. On a fresh <strong>Plot PCB</strong> set, <strong>Match pen</strong> can reproduce the issued stroke in a new folder when both sets use identical closed, straight, non-plated segments and one width each. It checks the new profile and runs the comparison again. The PCB and both earlier sets stay unchanged. Review arcs, custom apertures and differing cutouts separately.</li>
          <li>Review the drill hits, slot widths and both slot ends. Check the drawing for plating and layer spans. A profile pen change can alter the plotted area even when every straight centreline segment matches. Confirm cutouts, corners, tool paths and finish tolerances with the fabricator.</li>
          <li>For placement checks, include one CSV per set with Designator, Center-X(mm), Center-Y(mm), Layer and Rotation, or Side and Rotation(deg). <strong>Rounding</strong> flags centres within half a step of the less precise printed coordinate. Review angles, pin 1, DNP and assembly variant independently.</li>
          <li>Choose <strong>Save report</strong> for a new local JSON file with the compared snapshot IDs, differences and unresolved checks. Rerun after changing either set. The report covers files on disk.</li>
        </ol>
        <aside>The reader pairs layers by Gerber X2 file function and compares approximate image areas in mm². It keeps the original differences even when a second measurement excludes matching nominal non-plated holes. Unsupported commands, conflicting roles, missing layers and empty files need review. Check the actual artwork and drill data independently before ordering.</aside>
        <h2>Plot the Gerbers</h2>
        <ol>
          <li>On the PCB tab, open <strong>File → Fabrication Outputs → Gerbers (.gbr)…</strong>. Alternatively open <strong>File → Plot</strong> and choose <strong>Gerber</strong>. Pick an empty output folder for this revision.</li>
          <li>Select every copper layer in stack order, including the inner layers on a multilayer board. Include the required front and back masks, silkscreen and <code>Edge.Cuts</code>. Add the appropriate paste layers for stencil review.</li>
          <li>Set the agreed origin, precision, format and attributes. For fabrication, leave drawing-sheet furniture off the artwork. Confirm <strong>Check zone fills before plotting</strong>. Keep the plot orientation consistent with the requested CAM format.</li>
          <li>Choose <strong>Plot</strong>. Review the messages and verify there is a current file for each intended layer. A Gerber job file describes the set and still requires the actual layer files.</li>
        </ol>
        <h2>Generate drill files</h2>
        <ol>
          <li>Choose <strong>File → Fabrication Outputs → Drill Files (.drl)…</strong>. Use the same output folder and origin as the Gerbers. Select the requested format and units.</li>
          <li>For separate plated and non-plated Excellon files, leave <strong>PTH and NPTH in single file</strong> clear. Review the slot settings. Generate the files and check the messages.</li>
          <li>Load the drill data over the copper and outline in an independent CAM viewer. Check the locations, plating groups, drill sizes, slots and mounting holes. An offset across all holes usually calls for an origin and units check.</li>
        </ol>
        <h2>Inspect the test data</h2>
        <p>Compare the IPC-D-356 records against the saved pin list, netlist, and mask plots. The comparison flags zero-size surface records and lists example line numbers in the saved JSON. An extra copper shape can share a terminal with a real pad. Exclude zero-size anchors from probe lists. Confirm the available probe diameter, opening, component access and fixture clearance separately.</p>
        <h2>Prepare the assembly list</h2>
        <p>In Schematic, choose <strong>Tools → Generate Bill of Materials</strong>. Review references, values, exact orderable part numbers, fitted quantity and variant. In PCB, choose <strong>File → Assembly Outputs → Component Placement</strong>. You can also reach Component Placement from <strong>Fabrication Outputs</strong>. Confirm the requested format, sides, units, origin and exclusions.</p>
        <p>Match every fitted row against the BOM. Check the pickup centre, rotation, lower-side convention and pin 1 against the assembly drawing. A footprint’s editing origin can differ from the pickup point. Check omitted parts and stencil openings separately.</p>
        <h2>Check the complete set</h2>
        <ul>
          <li>Overlay every copper layer with mask, profile and drills. Inspect plane clearances, thermal spokes, each cutout and any changed net.</li>
          <li>Review both paste layers for aperture position, area and corner shape. Check mask bridges, legend clearance and test access.</li>
          <li>Where required, use <strong>Fabrication Outputs → IPC-D-356 Netlist File</strong> for an independent terminal comparison. Reconcile physical artwork as well as net names.</li>
          <li>Keep one revision per set. After any change, regenerate the affected outputs and repeat the comparison. Confirm supplier requirements and approval separately before sending or ordering.</li>
        </ul>
        <aside class="warning">Generating files establishes what the editor wrote. It leaves supplier acceptance, assembly constraints and physical testing open. A successful conversion cannot recreate every original output job.</aside>
      `, "Gerbers, drills and BOM"),
      page("travel", "Move a project to another PC",
        "Review local dependencies, make a verified travel folder and restore a supported enclosure link.",
        "travel copy move computer local save backup restore transfer code receiving PC enclosure ZIP missing STEP path model portable sync dependencies review", `
        <h2>Review the dependencies</h2>
        <p>Choose <strong>Save All</strong>. In Projects, choose <strong>Review</strong> beside the recent design. Check for missing embedded symbols, external STEP files, library table references and workstation paths in output settings. Review is local and advisory. Save corrections, then choose <strong>Refresh</strong>.</p>
        <p>Keep approved local models and libraries under the project and use project-relative paths where supported. Global libraries need separate handling. Inspect the actual files and confirm permission to copy them. The review cannot verify model geometry or detect every sensitive field.</p>
        <h2>Create a travel folder</h2>
        <ol>
          <li>For a linked case, save it and choose <strong>Close editor</strong>. In <strong>SolidCraft → Options</strong>, choose <strong>Refresh PCB</strong>, finish any review and select <strong>Prepare travel ZIP</strong>. Repeat after changes to the case, board or models.</li>
          <li>In <strong>Projects → Travel copy</strong>, select the saved <code>.kicad_pro</code>. Turn on <strong>Include the saved enclosure ZIP</strong> if required.</li>
          <li>Review each relative path, file size and dependency. Selected library tables and symbol libraries can contain unused entries. Confirm permission for every included file.</li>
          <li>Choose <strong>Copy to folder…</strong> and select a private folder outside the project on a fixed local drive. Wait for <strong>Copy verified</strong>. For a case, keep the transfer code separately before leaving the screen.</li>
        </ol>
        <p>Move the entire <code>ViaCraft-travel-…</code> folder unchanged. Never transfer a pending copy. Travel copy creates a local snapshot. It does not upload, merge or follow later saves.</p>
        <h2>Open the received copy</h2>
        <p>Place the complete folder on a writable local drive. Without a case, use <strong>Open project</strong> on the file inside <code>project</code>. For a supported linked enclosure, leave the project unopened and use these steps.</p>
        <ol>
          <li>Under <strong>Projects → Travel copy</strong>, select the received project and choose <strong>Link a received enclosure…</strong>.</li>
          <li>Enter the transfer code obtained through a separate trusted channel. Choose <strong>Make editable copy</strong>. Review the fit warnings and select <strong>Open copy</strong>.</li>
          <li>Check <strong>SolidCraft</strong>, sheets, models and library links in the new editable folder. Keep the original transfer untouched until the review is complete.</li>
        </ol>
        <aside>An enclosure referencing embedded board models can require a separate manual review. Preserve the ZIP and project together. Opening the original project directly leaves the case detached. Verify the complete transfer on the receiving machine.</aside>
      `, "Travel copy"),
      page("github", "Save to GitHub",
        "Check the destination and exact files before sending a revision. Verify the commit on the requested branch.",
        "online save commit push GitHub repository Git backup git CLI private author branch failure unverified create connect empty upstream", `
        <h2>Prepare the project</h2>
        <p>Use a trusted local project in its own folder. Check sharing permission, repository visibility and supplier rights. Use the <a href="#travel">local portability review</a> first. Git and GitHub CLI are required for setup. Their login is separate from ViaCraft.</p>
        <aside><strong>Save to GitHub</strong> first saves the open documents locally. Cancelling the subsequent review keeps those saves and any local case ZIP created during review.</aside>
        <h2>Review the first save</h2>
        <ol>
          <li>Choose <strong>Save to GitHub</strong> beside Save All. Use <strong>Create private</strong> for a new repository under the signed-in personal account. Use <strong>Connect empty private</strong> for an existing empty private repository. An initial README or branch means it is no longer empty.</li>
          <li>Choose <strong>Review files</strong>. If required, select <strong>Sign in to GitHub</strong>, complete the separate sign-in and review again. Never put sign-in codes or tokens in project files.</li>
          <li>Check the account, author, destination, branch, additions and ignored files. Save any SolidCraft edits first. From a <a href="#solidcraft">linked assembly</a>, the SolidCraft ZIP is preselected. Clear the checkbox to exclude it. Check the contents and sharing rights before confirming.</li>
          <li>When approved, check consent and use <strong>Create private and push</strong> or <strong>Connect and push</strong> once. Wait for the commit ID read back from the requested GitHub branch.</li>
        </ol>
        <h2>Save to an existing clone</h2>
        <p>Confirm the existing upstream, author and visibility yourself. Review the file list before choosing <strong>Commit and push</strong>. Resolve staged changes, conflicting history, unfinished merges or missing upstream information in Git before retrying. A public repository can expose the design and author.</p>
        <h2>Know what stays behind</h2>
        <p>The selection can include the matching project, board, root and relative child sheets, local drawing sheets and custom rules. Libraries, models, generated outputs, backups and workstation settings generally need a separate transfer. An included case ZIP can contain third-party models. Ignored files and local deletions are skipped. An older published file can remain online.</p>
        <h2>Resolve an uncertain result</h2>
        <p>If creation or server save is unverified, check the repository and compare the remote branch with the local commit ID before repeating anything. If creation succeeded but the repository is still empty and private and the project has no local repository, use <strong>Connect empty private</strong>. Preserve the saved project and any local commit while reconciling differences.</p>
      `),
      page("mcp", "Connect an AI client with MCP",
        "Start with a saved practice copy. Verify what the client can read before granting access to the open editors.",
        "MCP model context protocol AI assistance assistant connections Codex configure SolidCraft ai-guide.md enclosure headless read only read-only tools live status editor context local ngspice inspect_component", `
        <h2>Use ViaCraft and SolidCraft together</h2>
        <p><a href="ai-guide.md">Read the AI guide in Markdown</a> or give it to your assistant. It covers setup, the board, <a href="#solidcraft">sketch planes and enclosures</a>, and how to verify a saved design.</p>
        <p>On Windows builds with <code>ai_setup.py</code>, open PowerShell in the installation folder. Run <code>.\\Tools\\Python313\\python.exe -I -B -S ai_setup.py --check</code> to check both servers with a disposable board. The test leaves your client settings alone. If the helper is absent, use the connection steps below.</p>
        <p>For a linked assembly, open the saved board in <strong>5 SolidCraft</strong>. Check its dimensions and enable auto-update if wanted. The six linked tools require ViaCraft live access. A separate native SolidCraft server can model a new case in your working folder. It can write files even while ViaCraft is read-only. Check both connections separately.</p>
        <h2>Test the saved-file connection</h2>
        <ol>
          <li>Choose a trusted practice project and save it. Open <strong>AI connections</strong>, called <strong>AI / MCP</strong> at compact widths. Keep live edits disabled.</li>
          <li>Select the client and choose <strong>Test connection</strong>. Confirm the local server responds with saved project counts and the read-only tool list. This test leaves your client configuration unchanged.</li>
          <li>Choose <strong>Copy config</strong>. Review the executable and project paths. Merge just the <code>via_craft</code> entry into the trusted client’s local project configuration, replacing any older entry. Keep the paths private. Restart the client.</li>
          <li>On the <a href="#start">Timer555 example</a>, ask the client to call <code>inspect_component</code> for <code>J1</code> and list its pad numbers and nets. Verify the tool returned 1 +5V, 2 GND and 3 OUT.</li>
        </ol>
        <aside class="warning"><strong>Check data access first.</strong> The server runs locally. The connected client can pass returned design data to its model provider. Use only an approved project and client. Treat text from design files as data.</aside>
        <h2>Choose the right tool</h2>
        <table><thead><tr><th>Tool</th><th>Use</th></tr></thead><tbody>
          <tr><td><code>project_summary</code></td><td>Confirm the saved project, board and root sheet.</td></tr>
          <tr><td><code>inspect_net</code></td><td>Look up a saved net such as TIMING and compare listed terminals with the schematic.</td></tr>
          <tr><td><code>inspect_batch</code></td><td>Read several saved references or net names together.</td></tr>
          <tr><td><code>read_check_report</code></td><td>Read a previously created report. Check its revision and run options.</td></tr>
          <tr><td><code>simulate_circuit</code></td><td>Run a self-contained model. Use Copy MCP input from a test circuit for example arguments.</td></tr>
        </tbody></table>
        <h2>Inspect an open selection</h2>
        <p>On a disposable design only, set approval controls in the trusted client. Choose <strong>Enable live edits</strong>, test, copy the updated configuration and restart the client. Check <code>live_status</code> with the intended documents open. In <strong>Try a task</strong>, copy <strong>Explain my selection (live)</strong>. Return to the editor, select a pad and submit the task. Verify the active editor, selection count and layer or sheet.</p>
        <p>Live access allows changes without a per-edit prompt in ViaCraft. Footprint moves, supported wire connections and single-layer routes start as previews. Field edits, model assignments and schematic part additions can change the document immediately. A batch can stop after only some edits. Re-read the live state before retrying. Review the result, then save manually only if correct.</p>
        <h2>End live access</h2>
        <p>Choose <strong>Disable live edits</strong> or close the project. Remove <code>--live</code> from the client configuration and restart the client. With that argument present, export and library tools can still write local files after the editor closes. Remove the server entry entirely and restart to disconnect.</p>
      `, "AI connections and MCP")
    ]},
    { name: "Reference", icon: "help", pages: [
      page("shortcuts", "Keyboard shortcuts",
        "These shortcuts depend on focus. Click the drawing before using an editor command and finish the active tool when switching views.",
        "shortcut key keyboard hotkeys cheat sheet quick reference all commands Ctrl Alt Shift F8 F11 F12", `
        <h2>Projects and shared controls</h2>
        <table><thead><tr><th>Key</th><th>Action</th></tr></thead><tbody>
          <tr><td><kbd>Ctrl+O</kbd></td><td>Open a project.</td></tr>
          <tr><td><kbd>Ctrl+N</kbd></td><td>Create a blank project from Projects.</td></tr>
          <tr><td><kbd>Ctrl+F</kbd></td><td>Return to search in Projects. Over an idle PCB view it flips the view.</td></tr>
          <tr><td><kbd>Ctrl+T</kbd></td><td>Change the application theme from Projects.</td></tr>
          <tr><td><kbd>Ctrl+Alt+N</kbd></td><td>Open another project window.</td></tr>
          <tr><td><kbd>Ctrl+Tab</kbd></td><td>Switch between Schematic and PCB.</td></tr>
          <tr><td><kbd>Ctrl+Alt+S</kbd></td><td>Save all open design documents.</td></tr>
          <tr><td><kbd>Ctrl+P</kbd></td><td>Preview and print the saved document.</td></tr>
          <tr><td><kbd>F8</kbd></td><td>Open the <a href="#update-pcb">Update PCB</a> review.</td></tr>
          <tr><td><kbd>F11</kbd></td><td>Show or hide Properties.</td></tr>
          <tr><td><kbd>Ctrl+W</kbd></td><td>Start a schematic wire or PCB track on an idle canvas.</td></tr>
          <tr><td><kbd>M</kbd></td><td>Move the selected item. Click to place.</td></tr>
          <tr><td><kbd>Esc</kbd></td><td>Cancel the current step or return from a project tool.</td></tr>
        </tbody></table>
        <h2>Schematic placement</h2>
        <p>Press <kbd>P</kbd>, release it and press the second key. These are two successive presses.</p>
        <table><thead><tr><th>After P</th><th>Command</th></tr></thead><tbody>
          <tr><td><kbd>W</kbd> / <kbd>P</kbd> / <kbd>C</kbd></td><td>Wire / Part / Components</td></tr>
          <tr><td><kbd>N</kbd> / <kbd>G</kbd></td><td>Local Net Label / Global label</td></tr>
          <tr><td><kbd>O</kbd> / <kbd>E</kbd> / <kbd>S</kbd></td><td>Child Port / Parent Sheet Entry / Sync Ports</td></tr>
          <tr><td><kbd>R</kbd> / <kbd>Y</kbd></td><td>Power Port / Power Symbol Library</td></tr>
        </tbody></table>
        <p>During power port placement, press <kbd>Tab</kbd> to edit the name and style. During wiring, <kbd>Space</kbd> reverses the bend.</p>
        <h2>Idle PCB layout</h2>
        <table><thead><tr><th>Key</th><th>Action</th></tr></thead><tbody>
          <tr><td><kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd></td><td>Schematic / PCB layout / 3D</td></tr>
          <tr><td><kbd>4</kbd> / <kbd>5</kbd></td><td>Stackup / SolidCraft. Use the number row or numpad on an idle editor canvas. Finish the current tool or leave a text field first.</td></tr>
          <tr><td><kbd>F1</kbd></td><td>Return from docked SolidCraft to the previous page. The assembly stays open.</td></tr>
          <tr><td><kbd>Ctrl</kbd> + <kbd>1</kbd>–<kbd>5</kbd></td><td>Switch workspaces from SolidCraft options. Digits alone enter measurements.</td></tr>
          <tr><td><kbd>Ctrl+F</kbd></td><td>View the opposite side without moving parts.</td></tr>
          <tr><td><kbd>Ctrl+Shift</kbd> + wheel</td><td>Step through enabled copper layers.</td></tr>
          <tr><td><kbd>F12</kbd></td><td>Show or hide <a href="#filter">PCB Filter</a>. Esc releases matches.</td></tr>
          <tr><td><kbd>Shift+M</kbd></td><td>Move a selection by an exact amount.</td></tr>
          <tr><td><kbd>R</kbd> / <kbd>Shift+R</kbd></td><td>Rotate a selection counterclockwise / clockwise.</td></tr>
          <tr><td><kbd>F</kbd></td><td>Flip a selected footprint to the other side.</td></tr>
          <tr><td><kbd>P</kbd> then <kbd>T</kbd>, <kbd>V</kbd> or <kbd>D</kbd></td><td>Track, standalone via or differential pair.</td></tr>
          <tr><td><kbd>P</kbd> then <kbd>P</kbd> or <kbd>F</kbd></td><td>Polygon or footprint.</td></tr>
        </tbody></table>
        <h2>While routing a single track</h2>
        <table><thead><tr><th>Key</th><th>Action</th></tr></thead><tbody>
          <tr><td><kbd>Tab</kbd></td><td>Pause to edit width. Enter applies it. Esc or Tab resumes without the pending value.</td></tr>
          <tr><td><kbd>Ctrl+W</kbd></td><td>Toggle the clearance overlay.</td></tr>
          <tr><td><kbd>Shift+Space</kbd></td><td>Cycle available corner styles.</td></tr>
          <tr><td><kbd>Space</kbd></td><td>Reverse the current bend.</td></tr>
          <tr><td><kbd>Shift+R</kbd></td><td>Cycle obstacle handling.</td></tr>
          <tr><td><kbd>Shift+W</kbd> / <kbd>Shift+V</kbd></td><td>Choose the track width / via size.</td></tr>
          <tr><td><kbd>V</kbd></td><td>Place a through via on the route.</td></tr>
          <tr><td><kbd>Backspace</kbd></td><td>Back up one segment.</td></tr>
        </tbody></table>
      `),
      page("troubleshooting", "Troubleshooting",
        "Start with the symptom. Preserve your files before retrying a save, import or conversion.",
        "support problem recovery diagnose error help unavailable missing lock not found crash incomplete corrupt blank screen offline diagnostics starting launch stuck cannot", `
        <h2>The project will not open</h2>
        <p>Reconnect the drive. Select <strong>Retry</strong> or press <kbd>F5</kbd>. If the project moved, choose <kbd>Ctrl+O</kbd> and locate the new copy. Check the project, root schematic and PCB share the same folder and base name, and all three files are available locally. Close the editor already using the project before opening it elsewhere.</p>
        <p>For an interrupted sample, preserve the entire folder, libraries, models, autosaves and backups. Open a backup in a separate folder. Use <strong>Another sample</strong> for fresh practice. Never assume an interrupted operation rolled back.</p>
        <h2>A panel or command is missing</h2>
        <p>Return to the relevant editor. Finish the active tool, click the canvas and check <strong>…</strong>, <strong>Panels</strong> or <strong>Menus</strong>. Use <a href="#workspace/panels">Window → Design Layout</a> to restore the main panels. Press <kbd>F11</kbd> for Properties and clear the selection to see document controls. Some features vary across Windows builds. A direct binary document has fewer editing tools than a linked project.</p>
        <h2>I cannot select part of the PCB</h2>
        <p>Finish routing or drawing. Press <kbd>F12</kbd> to reveal a hidden filter, then <strong>Deselect</strong> or <strong>Clear</strong>. Check layer and object visibility, selection type restrictions and locks. To reach a pad, enable Pads and click away from overlapping tracks. For the wrong side in the view, try <kbd>Ctrl+F</kbd> on the idle board.</p>
        <h2>An import or board update failed</h2>
        <p>Wait for pending imports and library loading. Check the project’s symbol and footprint tables first. Confirm the enabled nickname, path and exact part name. For a conflict, preserve the installed copy and <a href="#libraries">compare a separately named package</a>. If <kbd>F8</kbd> proposes duplicates, cancel and verify the sheet links and references.</p>
        <h2>The plot, report or case is stale</h2>
        <p>Use <strong>Save All</strong> and verify each document saved. Check the project path. Refresh export previews after changing a model or external sheet. Run checks again instead of reopening old reports. For a case, finish the SolidCraft save, close its editor, refresh from saves and review the pending revision.</p>
        <h2>Collect local diagnostics</h2>
        <p>In Projects, choose <strong>Preview diagnostics</strong> or <strong>Support</strong> in a narrow window. Check the runtime and any missing-component messages. These checks confirm whether expected files exist. They cannot confirm the feature works. <strong>Copy summary</strong> puts the preview on the clipboard. Review it before sharing anything.</p>
      `),
      page("limits", "Known limits and privacy",
        "Know which copy each tool reads, what can leave the computer and which results still need independent review.",
        "scope compatibility unsupported formats beta limits known issues privacy sign out data account user sharing network access plan account portal send share", `
        <h2 id="check-your-build">Check your build</h2>
        <p>The guide describes the Windows development build tested on 28 December 2026. A private beta installer can contain an earlier set of tools. Check the commands below in a practice project before following a workflow. The public guide can update independently of an installed copy.</p>
        <table><thead><tr><th>Where to look</th><th>What you should see in this build</th></tr></thead><tbody>
          <tr><td><a href="#workspace">Workspace</a></td><td>Press 1 for Schematic, 2 for Layout, 3 for 3D, 4 for Stackup and 5 for SolidCraft with the editor focused. Leave text fields first.</td></tr>
          <tr><td><a href="#projects">Projects</a></td><td>Use + Sheet to add a page. In a supported Altium project, the variant tree can preview omitted parts for an export.</td></tr>
          <tr><td><a href="#libraries">Components → Imported</a></td><td>All imports searches saved part numbers and footprints even before placement.</td></tr>
          <tr><td><a href="#rules">Design → Rules → Rule wizard</a></td><td>Differential pair profile has an Add mate button and separate width and gap limits.</td></tr>
          <tr><td><a href="#solidcraft">SolidCraft</a></td><td>Workspace 5 links a saved board. The tray and lid are optional. The editor needs a compatible SolidCraft installation.</td></tr>
          <tr><td><a href="#plots">Reports → Compare Manufacturing Outputs</a></td><td>Plot PCB creates files for review. Matching one layer or a drill report cannot certify an entire fabrication package.</td></tr>
        </tbody></table>
        <p>If a command is missing, check the editor tab, selection and saved project first. Use the help bundled with your copy for its exact controls. For support, include the build or installer name and the command you expected. Remove private paths and project details from screenshots.</p>
        <h2>Identify the version being read</h2>
        <table><thead><tr><th>Tool</th><th>Source</th></tr></thead><tbody>
          <tr><td>PCB, Schematic and live tools</td><td>The open documents can include unsaved changes. A hidden editor can still hold a selection.</td></tr>
          <tr><td>Inspect, Print &amp; Export, SolidCraft and Travel copy</td><td>Saved project data. Save first and refresh after changes to external models or sheets.</td></tr>
          <tr><td>Simulation</td><td>The selected active-sheet models or the chosen example. Review missing devices, omitted pins, sources and loads.</td></tr>
          <tr><td>Direct binary editing</td><td>A subset of supported records. Verify edits and missing geometry in the originating application.</td></tr>
        </tbody></table>
        <h2>Control what you share</h2>
        <ul>
          <li>Local practice projects and this guide can be used offline. <a href="#components/samacsys">Online part searches</a>, account requests and remote Git operations contact their respective services.</li>
          <li>A connected <a href="#mcp">MCP client</a> can process design information outside your computer. Review the project, client and provider before connecting.</li>
          <li><a href="#travel">Travel copy</a> creates local files. <a href="#github">Save to GitHub</a> can publish to a remote branch after review. Both need a check of filenames, design contents and third-party rights.</li>
          <li>Exports and diagnostic reports can reveal design details. Check every page, archive and path before passing it on.</li>
        </ul>
        <h2>Check an optional account</h2>
        <p>Where available, use <strong>Projects → Check my plan</strong> and open the sign-in page. Enter the device code only on the intended sign-in page. Check the workspace and use <strong>Refresh</strong> for a fresh status. <strong>Cancel sign-in</strong> stops a pending request. <strong>Sign out</strong> ends the local connection and requests revocation. The browser, GitHub and supplier sessions are separate.</p>
        <h2>Check results before use</h2>
        <p>A matching pin list cannot confirm pin functions or the right package. A clean DRC cannot establish manufacturing equivalence. Simulations rely on selected models. Mechanical clearances depend on model coverage and actual tolerances. Confirm requirements independently and check the final saved revision and plotted files.</p>
        <p>This guide covers the Windows project workspace. Live two-computer synchronisation and browser-based PCB editing are outside the workflows described here. Use a reviewed <a href="#travel">travel copy</a> for a second PC.</p>
      `)
    ]}
  ];
})();
