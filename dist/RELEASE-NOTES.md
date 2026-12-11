# Cyber 72 — v1.5.0

Prepared 27 November 2026. Offline bilingual university project set in a fictionalized Old Dhaka district.

## Changes

- English mode shows English subtitles only; Bangla mode shows Bangla only. Speech remains Bangla.
- All ten cases now have a unique opening and two contextual questions with specific answers before the original problem. These conversations are unscored; only the final advice changes Health and progress.
- The conversation camera moves closer to frame the NPC’s face and upper body. Existing collision checks, gentle transitions and reduced-motion settings are retained.
- Sixty new male/female Bangla recordings cover the thirty introductory lines. They use the existing free voice setup and are bundled offline.

- Guidebook is now headed **Documentations**. Its body contains all ten level descriptions and hints. Continue or Back to game is fixed at the bottom right. The current level is subtly marked; no control cards, extra banners or disclosure panels remain.
- NPC conversations take place in the live city. The camera finds a clear shoulder, Rakib turns toward the neighbour, and the actual NPC gestures, blinks and makes restrained audio-driven mouth movements. Traffic and pedestrians continue moving; player movement is locked until leaving the conversation. Passing NPCs cannot obscure the camera. Camera and private facial geometry are restored on exit.
- Subtitles in the selected language are shown for stories and all thirty answer reactions. The original 80 local voice recordings remain unchanged. Listen first, use Reply at any time, or wait for playback to finish. Audio errors, mute and zero volume reveal replies without blocking play. The first numbered key while listening reveals choices instead of accidentally choosing an unseen answer.
- Correct and wrong outcomes remain in the street view, with a short takeaway and the next action. Health, progression, full restart and the existing death sequence are preserved.
- Short landscape camera framing, phone reply layouts, keyboard focus and reduced-motion support are included. The former portrait popup is no longer used.

## Verification

Automated checks cover all ten live encounters, player movement locking, ongoing traffic, camera clearance, stories in both languages, all sixty answer/gender combinations, muted/error playback, keyboard reply reveal, original MP3 selection, guidebook contents, death reset, restart and completion. Offline packaging verifies all scripts, textures, motion and audio against source; the editable archive is compared file by file.

Browser checks cover the new document, Continue, fresh restart, live conversation, both subtitle languages, safe and risky replies, return to exploration, and desktop, 390 × 844 portrait and 844 × 390 landscape layouts. Viewport checks do not establish performance on physical phones. Facial movement is approximate audio response, not word-accurate lip sync; subtitle paragraphs stay readable throughout each clip.

## Demonstration

1. Start a fresh game. Scroll through **Documentations**, then choose **Continue**.
2. Follow the amber marker, approach the neighbour and press **E** or **Talk**.
3. Watch the neighbour speak in the street while reading the Bangla and English subtitles.
4. Choose **Reply** or let the recording finish, then click an answer or press **1–3**.
5. Listen to the answer-specific reaction and continue to the next neighbour. A wrong reply costs 40 Health.
6. Open **Pause → Guidebook** to read help again. **Restart game** returns to level 1 with 100 Health and opens the document.

## Limits and credits

The project is not claimed to be government approved or accessibility certified. Test a complete session on the intended presentation laptop and a chosen phone; review Bangla voices/signs with a native reviewer and learning content with an educator. The characters remain stylized and facial animation is approximate. Voice preference is subjective; restored audio is synthetic.

Save storage belongs to the browser and origin/path. Moving files or changing browsers may create a separate save. Audio may require the first click because browsers limit autoplay.

- [Three.js license](city/vendor/THREE-LICENSE.txt)
- [Character sources](city/people/CREDITS.txt)
- [Motion credits](city/people/MOTION-CREDITS.txt)
- [Artwork credits](assets/ART-CREDITS.md)
- [Voice credits](city/VOICE-CREDITS.md)
- [Teaching notes and sources](city/SCAM-REFERENCES.md)

Shop names help represent the setting; they do not imply brand, university or government endorsement.


## Level 10 celebration

Completing the tenth case displays a Cyber Man of the Day award, confetti and an original offline victory fanfare after the final NPC voice finishes. The sound follows Game sound effects volume and master mute; reduced-motion mode removes confetti and award motion. Back to home returns to the welcome menu and preserves completion. Restart walk begins a fresh campaign at level 1 with 100 Health and opens Documentations. Escape from the award also returns home. Leaving or restarting stops the celebration audio.
## Verification follow-up · 27 November 2026

Completed a fresh automated pass of all ten missions, the fallback texture decoder, campaign save/reload, death/restart, keyboard camera, guidebook, dialogue language selection, 5,040 gait samples and 58 outfits across 1,392 poses. The wardrobe check reported no flagged overlaps. These checks use scene/geometry harnesses and do not prove every visible pose is perfect.

Browser-tested the actual standalone victory screen in English and Bangla, desktop, 390 × 844 portrait and 844 × 390 landscape layouts. Back to home returns to the welcome menu; Continue restores completion; Restart walk opens Documentations and returns to level 1 with 100 Health. Fixed the award initially focusing a hidden heading and made dialog descriptions follow the selected language. Verified the corrected visible heading and Tab to the first ending button. No browser errors appeared.

Rendered the real victory music using browser OfflineAudioContext: peak 0.0947, RMS 0.0140, non-silent and without clipping at 50% effects volume. This is signal verification, not a subjective listening review or a test of the user's speakers. Physical mobile performance and every possible device/browser combination remain untested.
