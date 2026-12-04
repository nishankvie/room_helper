const ROOMS = [
  {
    id: "danube",
    name: "Danube Room",
    floor: "2nd floor",
    equipment: ["75\" display", "ClickShare", "USB-C cable on table", "Logitech Rally camera", "Ceiling mic"],
    shareSteps: [
      "Plug the USB-C cable into your laptop.",
      "The display switches automatically — wait 5 seconds.",
      "If nothing happens, press the Source button on the remote (bottom shelf) and choose HDMI 2.",
      "To extend/mirror, press Windows + P or ⌘ + display settings."
    ],
    callSteps: [
      "Open Teams, Zoom, or Meet on your laptop.",
      "In audio/video settings, choose 'Logitech Rally Camera' and 'Rally Mic' (ceiling mic).",
      "Start your call — the screen will show your video feed.",
      "Volume: use the Logitech remote on the table."
    ],
    quickFixes: {
      "No signal on screen": [
        "Check the USB-C cable is fully plugged into your laptop.",
        "Press Source on the remote and select HDMI 2.",
        "Try a different port on your laptop or use the HDMI adapter in the drawer."
      ],
      "Screen sharing": [
        "Unplug and replug the USB-C cable.",
        "On Mac: System Settings → Privacy → Screen Recording — allow your app.",
        "Press Windows + P (or mirror on Mac) and choose 'Extend' then 'Duplicate'."
      ],
      "Camera": [
        "In your video app, switch the camera to 'Logitech Rally Camera'.",
        "Unplug the camera's USB-A cable from the wall panel and replug it.",
        "Restart your video app."
      ],
      "Audio / mic": [
        "In your video app, set mic to 'Rally Mic' and speaker to 'Logitech Rally'.",
        "Check the volume knob on the Logitech remote — it may be muted.",
        "Unplug and replug the ceiling-mic cable from the wall panel."
      ],
      "Wi-Fi": [
        "Connect to 'Office-5G' (password on the whiteboard).",
        "Move closer to the access point in the ceiling — this room has weak signal near the door.",
        "If still down, use the Ethernet cable in the drawer."
      ],
      "Cables / adapters missing": [
        "USB-C cable should be on the table. HDMI adapter is in the top drawer.",
        "Extra cables are in the IT cabinet on floor 2 (code: 1234).",
        "Report it so IT can restock."
      ],
      "Other": [
        "Check the other quick-fix categories above.",
        "If still stuck, report it and IT will follow up."
      ]
    }
  },
  {
    id: "prater",
    name: "Prater Room",
    floor: "3rd floor",
    equipment: ["86\" display", "Barco ClickShare", "HDMI cable on wall panel", "Owl Meeting camera", "Built-in soundbar"],
    shareSteps: [
      "Grab the ClickShare button from the holder on the table.",
      "Plug it into your laptop's USB-A or USB-C port.",
      "Press the button once — your screen appears on the display in a few seconds.",
      "To stop sharing, press the button again."
    ],
    callSteps: [
      "Start your call on your laptop.",
      "Set the camera to 'Meeting Owl Pro' and the mic/speaker to 'Owl Audio'.",
      "The Owl rotates to face whoever is talking — no adjustments needed.",
      "Volume: use the +/- buttons on the Owl base."
    ],
    quickFixes: {
      "No signal on screen": [
        "Press the power button on the display remote (hanging on the wall).",
        "Check the HDMI cable is plugged in — this room has a loose connector near the wall.",
        "Switch input to HDMI 1 using the remote."
      ],
      "Screen sharing": [
        "Replug the ClickShare button — wait for the LED ring to turn white.",
        "If the ClickShare software didn't launch, run it from your taskbar/menu bar.",
        "Try the HDMI cable on the wall panel as a fallback."
      ],
      "Camera": [
        "Make sure the Owl is powered — the base should glow blue.",
        "In your video app, select 'Meeting Owl Pro' as the camera.",
        "Unplug the Owl's power cable for 10 seconds and replug."
      ],
      "Audio / mic": [
        "Select 'Owl Audio' as both mic and speaker in your app.",
        "Increase volume on the Owl base (+/- buttons).",
        "Check the room's soundbar isn't set to a different input."
      ],
      "Wi-Fi": [
        "Connect to 'Office-5G' (password on the whiteboard).",
        "This room can have interference — try sitting closer to the window side.",
        "Ethernet port is on the wall panel near the display."
      ],
      "Cables / adapters missing": [
        "HDMI cable is on the wall panel. USB-C adapter is in the grey tray on the shelf.",
        "Extra cables are in the IT cabinet on floor 3 (code: 1234).",
        "Report it so IT can restock."
      ],
      "Other": [
        "Try the relevant quick-fix above.",
        "Report it if still unresolved."
      ]
    }
  },
  {
    id: "kahlenberg",
    name: "Kahlenberg Room",
    floor: "4th floor",
    equipment: ["65\" display", "Apple TV (AirPlay)", "USB-C hub on table", "Jabra Speak 750", "HDMI adapter"],
    shareSteps: [
      "On Mac: click the AirPlay icon in the menu bar and choose 'Kahlenberg TV'.",
      "On PC: press Windows + K and select 'Kahlenberg TV' from the list.",
      "If AirPlay doesn't appear, make sure you're on 'Office-5G' — not the guest network.",
      "To stop, click the AirPlay icon again and choose 'Stop Mirroring'."
    ],
    callSteps: [
      "Connect to the USB-C hub — it powers the Jabra speaker on the table.",
      "In your video app, set mic and speaker to 'Jabra Speak 750'.",
      "No dedicated camera in this room — use your laptop camera.",
      "Volume: tap +/- on the Jabra puck."
    ],
    quickFixes: {
      "No signal on screen": [
        "Check the Apple TV box under the display is on (white LED).",
        "Press the TV input button and select 'Apple TV'.",
        "Restart the Apple TV: hold Menu + TV button on the remote for 5 seconds."
      ],
      "Screen sharing": [
        "Confirm you're on the 'Office-5G' network — AirPlay won't work on the guest Wi-Fi.",
        "On Mac, sign out of AirPlay and reconnect.",
        "As a fallback, use the HDMI adapter and cable on the table."
      ],
      "Camera": [
        "This room has no room camera — your laptop camera is the only option.",
        "Position your laptop to face participants.",
        "Consider requesting a webcam from IT."
      ],
      "Audio / mic": [
        "Make sure the USB-C hub is plugged in — it powers the Jabra.",
        "Select 'Jabra Speak 750' in your app settings.",
        "Tap the mute button on the Jabra (top centre) to unmute if the red ring is on."
      ],
      "Wi-Fi": [
        "Connect to 'Office-5G' — AirPlay requires this network.",
        "If the signal is weak, check the access point (ceiling, near window) is on.",
        "Ethernet is available on the USB-C hub."
      ],
      "Cables / adapters missing": [
        "USB-C hub and HDMI adapter are on the table.",
        "Extra cables in IT cabinet, floor 4 (code: 1234).",
        "Report it so IT can restock."
      ],
      "Other": [
        "Try the relevant quick-fix above.",
        "Report it if still unresolved."
      ]
    }
  },
  {
    id: "phonebooth",
    name: "Phone Booth",
    floor: "2nd floor",
    equipment: ["27\" monitor", "USB-C cable", "Jabra Evolve2 headset (on hook)", "Webcam"],
    shareSteps: [
      "Plug the USB-C cable into your laptop.",
      "The monitor switches on automatically.",
      "If not, press the monitor's power button on the bottom-right edge.",
      "Only one person fits here — this booth is for solo calls and focus work."
    ],
    callSteps: [
      "Take the Jabra headset from the hook and plug the USB dongle into your laptop.",
      "In your video app, set mic and speaker to 'Jabra Evolve2'.",
      "Set the camera to 'Booth Webcam' (USB, top of monitor).",
      "Keep the door closed for best audio."
    ],
    quickFixes: {
      "No signal on screen": [
        "Check the USB-C cable — the connector can be loose on this monitor.",
        "Press the power button on the bottom-right edge of the monitor.",
        "Try unplugging and replugging the cable."
      ],
      "Screen sharing": [
        "Replug the USB-C cable.",
        "On Mac, check System Settings → Displays — the external monitor should appear.",
        "Restart your laptop display settings with Windows + P / System Preferences."
      ],
      "Camera": [
        "Select 'Booth Webcam' in your video app.",
        "Unplug and replug the webcam's USB cable (back of the monitor).",
        "Check there's no privacy cover over the lens."
      ],
      "Audio / mic": [
        "Plug the Jabra USB dongle into your laptop.",
        "Select 'Jabra Evolve2' for both mic and speaker.",
        "Press the call button on the headset to unmute."
      ],
      "Wi-Fi": [
        "Connect to 'Office-5G' (password on the inside wall).",
        "The booth has good signal — if still weak, restart your Wi-Fi adapter.",
        "Ethernet port is under the desk."
      ],
      "Cables / adapters missing": [
        "USB-C cable is attached to the monitor. Headset should be on the hook.",
        "Spare cables in IT cabinet, floor 2 (code: 1234).",
        "Report it so IT can restock."
      ],
      "Other": [
        "Check the relevant quick-fix above.",
        "Report it if still unresolved."
      ]
    }
  }
];
