import type { LegalDocument } from "./types";
import { STUDIO_EMAIL } from "../studio";

/* Politique de confidentialité de MiniMoi : l'URL donnée à la Play Console.
   L'app n'a ni compte, ni pub, ni analytics ; la seule requête réseau envoie
   un code-barres à Open Food Facts. À tenir à jour si ça change. */

export const MINIMOI_PRIVACY: LegalDocument = {
  lastUpdated: "December 1, 2026",
  sections: [
    {
      title: "Overview",
      blocks: [
        {
          type: "paragraph",
          text: "MiniMoi is a daily progress app developed by NODIN Studio: a little character who looks like you lives in one illustrated world per area of your life (sleep, walking, nutrition, speaking, workouts, memory and more) and earns a sticker each day you show up. This policy explains what data the app handles. In short: everything stays on your phone.",
        },
      ],
    },
    {
      title: "No Account, No Personal Data Collected By Us",
      blocks: [
        {
          type: "paragraph",
          text: "MiniMoi does not require an account or any sign-in. NODIN Studio operates no server and no database for it: we never receive your name, email address, location, health information or anything you enter in the app, and we hold no profile about you.",
        },
      ],
    },
    {
      title: "Data Stored on Your Device",
      blocks: [
        {
          type: "paragraph",
          text: "What you log is stored only on your device, in the app's own storage:",
        },
        {
          type: "list",
          items: [
            "Your days, stickers, streaks and titles, and your character's look.",
            "Sleep: your nights and, if you write them, your dreams.",
            "Steps read from your phone's step counter.",
            "Workouts: sets, repetitions, weights and favourite drills.",
            "Meals: the foods you add, their weights and, if you take or pick one, a reduced photo of your plate.",
            "Speaking exercises: your voice recordings, kept so you can play them back.",
            "If you give them, your birth year, sex, weight and height, used only on the device to work out an optional daily calorie guide.",
          ],
        },
        {
          type: "paragraph",
          text: "None of this is sent to NODIN Studio or to anyone else. Uninstalling the app, or clearing its data in your phone's settings, permanently deletes all of it.",
        },
      ],
    },
    {
      title: "Permissions",
      blocks: [
        {
          type: "list",
          items: [
            "Camera: to take a photo of your plate and to read a packaged product's barcode. Photos stay on your phone.",
            "Photos: to pick a meal photo you already took. Only the photo you pick is copied into the app.",
            "Microphone: to record yourself during speaking exercises and play the recording back. Recordings stay on your phone.",
            "Physical activity: to read your phone's step counter and fill in today's steps.",
          ],
        },
        {
          type: "paragraph",
          text: "Each permission can be refused or withdrawn in your phone's settings. The app keeps working; that feature is then filled in by hand.",
        },
      ],
    },
    {
      title: "The Only Network Request: Open Food Facts",
      blocks: [
        {
          type: "paragraph",
          text: "When you scan a packaged product's barcode, MiniMoi sends that barcode number, and nothing else, to the open food database Open Food Facts (world.openfoodfacts.org) to get the product's name and nutrition values. Like any website, Open Food Facts receives the IP address of the request; its own privacy policy applies: https://world.openfoodfacts.org/privacy. Searching foods by name works offline, in the ANSES Ciqual table bundled with the app.",
        },
      ],
    },
    {
      title: "Text-to-Speech",
      blocks: [
        {
          type: "paragraph",
          text: "Sentences read aloud in the speaking exercises use your phone's own text-to-speech engine, as set in your system settings, not a MiniMoi service.",
        },
      ],
    },
    {
      title: "No Ads, No Analytics, No Tracking",
      blocks: [
        {
          type: "paragraph",
          text: "MiniMoi shows no advertising and embeds no analytics, crash reporting, advertising or social network SDK. It does not access your device's advertising identifier. Nothing is ever sold or shared.",
        },
      ],
    },
    {
      title: "Sharing and Export",
      blocks: [
        {
          type: "paragraph",
          text: "If you use the export feature, a file with your data is created on your phone and you choose yourself where to send it.",
        },
      ],
    },
    {
      title: "Health Information",
      blocks: [
        {
          type: "paragraph",
          text: "MiniMoi helps you keep track of habits such as sleep, steps, workouts and meals. It is not a medical device and does not give medical advice. The calorie guide is an estimate from a published formula; for any health concern, or if tracking food weighs on you, talk to a doctor.",
        },
      ],
    },
    {
      title: "Children's Privacy",
      blocks: [
        {
          type: "paragraph",
          text: "MiniMoi is not directed at children under 13. We do not knowingly collect personal information from anyone, children included.",
        },
      ],
    },
    {
      title: "Your Rights and Contact",
      blocks: [
        {
          type: "paragraph",
          text: `Because we hold no personal data about you, there is nothing on our side to access, correct or delete: your data is on your phone, under your control. For any question, contact NODIN Studio at ${STUDIO_EMAIL}. If you email us, we use your address and message only to answer you, and delete the thread once the request is closed.`,
        },
      ],
    },
    {
      title: "Changes to This Policy",
      blocks: [
        {
          type: "paragraph",
          text: "We may update this policy from time to time. Changes will be reflected on this page with an updated revision date.",
        },
      ],
    },
  ],
};
