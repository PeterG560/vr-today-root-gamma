4RnH · Today (vr-today-root3)
================================

What this is
------------
A clean "Today" page frame that renders the 17×12 grid and places FIVE
menu buttons on Row 12 with **easy title patching**.

Files
-----
- index.html            : Page scaffold and menu row elements
- css/styles.css        : Grid frame and typography (Calibri 11, bold for menus)
- js/menu-config.js     : EDIT THIS to change the five menu titles
- js/apply-menu-patch.js: Applies the titles to the five menu buttons at load

Default menu titles
-------------------
HELP · Enquiries · Reports · Setup · Log Out

How to change menu titles
-------------------------
Open `js/menu-config.js` and edit the array:

    window.MENU_TITLES = [
      "HELP",
      "Enquiries",
      "Reports",
      "Setup",
      "Log Out"
    ];

Save, then reload. This same patch file can be reused on other pages if those
pages use the same element IDs: `menu-1` … `menu-5` (or adapt as needed).

Cell spans (Row 12)
-------------------
- menu-1 => B–E
- menu-2 => F–H
- menu-3 => I–K
- menu-4 => L–N
- menu-5 => O–Q

Notes
-----
- Borders are drawn as a base frame; menu buttons themselves have solid borders.
- Column A (1.5×) and Column B (0.5×) are approximated in the menu row layout.
- No images or external assets are included.
