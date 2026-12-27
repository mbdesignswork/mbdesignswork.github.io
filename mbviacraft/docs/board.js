// ViaCraft Guide · PCB workspace
window.VCBoard = {
  title: "Board shape",
  summary: "Make a board to exact dimensions, draw a custom outline or cut an opening for a connector.",
  keywords: "planning outline design edge cuts size radius rounded exact rectangle cutout slot hole selection DXF board shape toolbar panel pin primitives",
  body: `
    <h2>Make a 100 × 80 mm board</h2>
    <ol>
      <li>Open the PCB. Choose <strong>Design → Board Shape → Exact Rectangle</strong>. The board icon in the quick toolbar above the canvas opens the same tool by default.</li>
      <li>Enter <strong>100</strong> for Width and <strong>80</strong> for Height. Use <strong>3</strong> for a 3 mm corner radius, or <strong>0</strong> for square corners.</li>
      <li>Set <strong>Left X</strong> and <strong>Top Y</strong> to <strong>50</strong> each for this example. These are absolute millimetres from the top left of the drawing page. X increases to the right and Y increases downwards.</li>
      <li>Accept the size and choose <strong>Fit</strong>. Run <strong>Design → Board Shape → Check Board Shape</strong>. Look for one closed outside edge and zero cutouts.</li>
    </ol>
    <aside class="warning">On an existing board, Exact Rectangle replaces its outside edge. Parts and tracks stay where they are. Check that every hole, component and copper clearance still fits. Use Undo to restore the previous outline.</aside>
    <h2>Use the quick toolbar</h2>
    <p>Click the main part of an icon to use it. Click its arrow, right-click or hold the main button briefly for related commands. Each group remembers the most recent choice while the editor stays open. Restore the bar from <strong>View → Quick Toolbar</strong>.</p>
    <p>Use <kbd>1</kbd> for the layer stack, <kbd>2</kbd> for layout and <kbd>3</kbd> for the 3D board. <strong>View → Workspace → Board Planning</strong> returns to layout and activates Board Outline, the physical edge layer stored as <code>Edge.Cuts</code>.</p>
    <h2>Draw a custom perimeter</h2>
    <p>Start with a blank outline. Choose <strong>Design → Board Shape → Draw Outline</strong>. Click each corner and click the first point again to close the loop. Press <kbd>Esc</kbd> to leave the tool. For a rectangle, choose <strong>Draw Rectangle</strong> and click two opposite corners.</p>
    <p>For separate lines and arcs, use <strong>Draw Line</strong> and <strong>Draw Arc</strong> under Board Shape. Snap each end to its neighbour. Choose <strong>Select Outer Edge</strong> to inspect the existing perimeter. Use <strong>Move Board Shape</strong> to offset the edge and all its cutouts together. Components and copper stay fixed.</p>
    <h2>Build from selected objects</h2>
    <ol>
      <li>Use <strong>Import Outline Graphics</strong> or draw the intended perimeter on a mechanical drawing layer. Check the imported units and layer before placing it.</li>
      <li>Select just the closed perimeter. Choose <strong>Design → Board Shape → Define Board Shape from Selected Objects</strong>. Check the proposed size before confirming.</li>
      <li>The original drawings stay in place. Hide their layer to see the new edge clearly. To go the other way, use <strong>Create Primitives from Board Shape</strong> and choose the drawing layer and line width. Include cutouts if needed.</li>
    </ol>
    <p>If the conversion stops, look for gaps, crossings, duplicate lines, multiple outside loops or locked edges. Keep tracks, pads and footprint-owned geometry out of the selection.</p>
    <h2>Use the outline of a STEP body</h2>
    <ol>
      <li>Choose <strong>Design → Board Shape → Define Board Shape from 3D Body (STEP)</strong>. Open a local <code>.step</code> or <code>.stp</code> solid.</li>
      <li>Choose a flat face parallel to the XY plane. Compare the body number, dimensions and Z height with your mechanical drawing. Check which side contains any asymmetric notch.</li>
      <li>Set the left and top coordinates in mm. Check the proposed replacement before accepting. Use Undo if the shape or position is wrong.</li>
    </ol>
    <p>This command takes the outer perimeter of one face with straight lines and circular edges. The selected face’s internal holes stay out of the import. Existing PCB cutouts are checked against the new boundary. Confirm each hole separately and check the board in 3D.</p>
    <h2>Cut a hole in the board</h2>
    <p>On the example board choose <strong>Design → Board Shape → Rectangular Cutout</strong>. Enter width 12, height 6, radius 1, left 94 and top 87. This centres the opening on this example board. Confirm, then check that the outline report now shows one cutout.</p>
    <p>For a different shape choose <strong>Define Board Cutout</strong> and draw a closed loop fully inside the board, or select a closed drawing and choose <strong>Cutouts from Selected Objects</strong>. Leave space to the outer edge and other openings.</p>
    <aside>A <strong>Polygon Pour Cutout</strong> removes copper from a zone. A <strong>board cutout</strong> removes board material. Use a mounting-hole footprint for a specified drilled hole.</aside>
    <h2>Check before ordering</h2>
    <p>Save and reopen the PCB, check the dimensions again, refill zones and inspect it in 3D. Run the <a href="#checks">design rule check</a>. Review the <a href="#plots">actual outline plot and drills</a> against your drawing and the fabricator’s limits. A closed perimeter alone cannot confirm tool clearance or fit.</p>
  `
};
