import { translate } from '@docusaurus/Translate';

/*
 * The docs home's long middle: setting up, the first week, the five ideas the guides lean on, what to do when
 * something isn't working, and the words the guides use. Every line is taken from the guide it links to, so a reader
 * who follows the link finds the same fact with its steps. `to` is a docs path (an anchor may follow); the link text
 * is that page's own title.
 */

/** One titled entry that ends in a link to the guide holding its steps. */
export interface Entry {
  key: string;
  title: string;
  body: string;
  to: string;
  /** Link text for a page the docs directory doesn't list (the compare hub). */
  linkTitle?: string;
}

/** One glossary term. */
export interface Term {
  key: string;
  term: string;
  def: string;
}

/** Setting AChat up on each device, plus the demo (which lives on the app, so it has no docs path). */
export const SETUP = (): Entry[] => [
  {
    key: 'web',
    title: translate({ id: 'home.setup.web.title', message: "In a browser" }),
    body: translate({ id: 'home.setup.web.body', message: "Open AChat in any current browser on a phone, tablet or computer. There's nothing to install. On a phone the pages are laid out like an app, with the main action near your thumb and the page links under \"More links\"." }),
    to: '/getting-started/installation',
  },
  {
    key: 'android',
    title: translate({ id: 'home.setup.android.title', message: "On Android" }),
    body: translate({ id: 'home.setup.android.body', message: "Install AChat from Google Play. Android asks before AChat uses the camera to scan a code, the microphone for voice notes and dictation, notifications, or your location, which only a chat with device and location history on asks for." }),
    to: '/getting-started/installation',
  },
  {
    key: 'ios',
    title: translate({ id: 'home.setup.ios.title', message: "On an iPhone or iPad" }),
    body: translate({ id: 'home.setup.ios.body', message: "There's no iOS app. Open AChat in Safari and sign in with the same Google account; your chats are the same ones you see on Android or a computer." }),
    to: '/getting-started/installation',
  },
  {
    key: 'language',
    title: translate({ id: 'home.setup.language.title', message: "In your language" }),
    body: translate({ id: 'home.setup.language.body', message: "Pick one of eleven languages in the appearance panel, where each is listed under its own name. Arabic and Urdu turn the whole layout right to left. The same panel holds the theme, colour, text size and motion settings." }),
    to: '/features/themes-and-accessibility',
  },
  {
    key: 'alerts',
    title: translate({ id: 'home.setup.alerts.title', message: "With the alerts you choose" }),
    body: translate({ id: 'home.setup.alerts.body', message: "Notifications stay off until you open \"Account\", then \"Preferences\", and choose \"Allow notifications\". Each alert names the chat or the sender and never shows the message. \"Mute notifications\" quiets one chat without stopping its messages." }),
    to: '/features/notifications-and-email',
  },
];

/** The seven tasks after Quick Start, in the order that saves trouble later. */
export const FIRST_WEEK = (): Entry[] => [
  {
    key: 'key',
    title: translate({ id: 'home.week.key.title', message: "Put the recovery key somewhere off this device" }),
    body: translate({ id: 'home.week.key.body', message: "AChat shows the key once. Save it in a password manager or on paper at home. If you lose it while another device is still linked, replace it from \"Account\", then \"Recovery\"; the old key stops working when the new one is made." }),
    to: '/features/devices-and-recovery',
  },
  {
    key: 'link',
    title: translate({ id: 'home.week.link.title', message: "Link your second device" }),
    body: translate({ id: 'home.week.link.body', message: "On the laptop or tablet, choose \"Link this device\", scan its code from the phone you're signed in on, and approve. Both screens can show a security code; if the two don't match, remove the device you don't trust." }),
    to: '/features/devices-and-recovery',
  },
  {
    key: 'contacts',
    title: translate({ id: 'home.week.contacts.title', message: "Add the people you talk to most" }),
    body: translate({ id: 'home.week.contacts.body', message: "Search a username, share your invite link, or show your QR code. Someone you haven't accepted can send one message, and it waits in \"Message requests\" with any media hidden until you choose." }),
    to: '/features/personal-chats-and-contacts',
  },
  {
    key: 'group',
    title: translate({ id: 'home.week.group.title', message: "Make one group" }),
    body: translate({ id: 'home.week.group.body', message: "A private group is end-to-end encrypted like a personal chat. People who ask to join by its link wait for an admin, and new members see the messages sent after they join, not the ones before." }),
    to: '/features/groups-and-communities',
  },
  {
    key: 'timer',
    title: translate({ id: 'home.week.timer.title', message: "Decide how long one chat keeps its messages" }),
    body: translate({ id: 'home.week.timer.body', message: "Turn on disappearing messages for 1 minute, 1 hour or 1 day, or send a single photo as \"View once\". Either way, anyone can still take a screenshot of what's on their screen." }),
    to: '/features/manage-messages',
  },
  {
    key: 'twostep',
    title: translate({ id: 'home.week.twostep.title', message: "Add two-step sign-in" }),
    body: translate({ id: 'home.week.twostep.body', message: "Open \"Account\", then \"Security\", and choose \"Set up two-step sign-in\". After Google signs you in, AChat asks for a six-digit code from an authenticator app. Keep the ten recovery codes somewhere other than the phone." }),
    to: '/developers/two-step-sign-in',
  },
  {
    key: 'help',
    title: translate({ id: 'home.week.help.title', message: "Make up your mind about recovery help" }),
    body: translate({ id: 'home.week.help.body', message: "Recovery help is on unless you turn it off. It can restore your history after two-step verification and a seven-day wait. Turn it off, and once the key and every device are gone, nobody can restore it, the AChat team included." }),
    to: '/features/devices-and-recovery#recovery-help',
  },
];

/** The five ideas most questions come back to. */
export const IDEAS = (): Entry[] => [
  {
    key: 'two-ways',
    title: translate({ id: 'home.ideas.twoWays.title', message: "An account or a display name" }),
    body: translate({ id: 'home.ideas.twoWays.body', message: "There are two ways to be in a chat. An account is a Google sign-in plus a username, and it opens personal chats, contacts, groups, communities, status and kept rooms. A display name is for one anonymous room and needs nothing else. AChat never links the two, even when you have both." }),
    to: '/concepts/how-it-works',
  },
  {
    key: 'accepted',
    title: translate({ id: 'home.ideas.accepted.title', message: "Contacts are accepted, not found" }),
    body: translate({ id: 'home.ideas.accepted.body', message: "Anyone can look up your username, but finding it only lets them ask. A personal chat opens when one of you accepts the other's request. A blocked person can't message you or send you requests, and isn't told." }),
    to: '/features/personal-chats-and-contacts',
  },
  {
    key: 'encrypted',
    title: translate({ id: 'home.ideas.encrypted.title', message: "Some chats are encrypted, some aren't" }),
    body: translate({ id: 'home.ideas.encrypted.body', message: "Personal chats, private groups and rooms with a password are end-to-end encrypted. Open rooms, community channels and status are not, so write there as you would on any website. Encryption protects a message on the way and on the server; it can't stop someone copying what they've read." }),
    to: '/concepts/security-and-encryption',
  },
  {
    key: 'devices',
    title: translate({ id: 'home.ideas.devices.title', message: "Your devices hold your history" }),
    body: translate({ id: 'home.ideas.devices.body', message: "Encrypted history lives on the devices you approve, and Google sign-in alone can't bring it back. That's why the recovery key, a second linked device and recovery help matter more here than in an app that keeps a readable copy for you." }),
    to: '/features/devices-and-recovery',
  },
  {
    key: 'clock',
    title: translate({ id: 'home.ideas.clock.title', message: "Everything has a clock" }),
    body: translate({ id: 'home.ideas.clock.body', message: "Personal chats and groups keep their history until someone deletes it. Each anonymous room message is kept for a set number of days after it's sent, 10 by default. Trash holds what was deleted for 30 days by default, and a status lasts 24 hours. Where the AChat team can change a number, the guides give the default." }),
    to: '/concepts/how-it-works',
  },
];

/** Bringing a particular set of people here, and which kind of chat fits them. */
export const MOVING = (): Entry[] => [
  {
    key: 'family',
    title: translate({ id: 'home.moving.family.title', message: "A family" }),
    body: translate({ id: 'home.moving.family.body', message: "Make a private group and share its link; an admin approves each person who asks to join. Ask everyone to save their recovery key on the first day, because AChat shows it once and nobody can show it again." }),
    to: '/features/groups-and-communities',
  },
  {
    key: 'club',
    title: translate({ id: 'home.moving.club.title', message: "A club or a class" }),
    body: translate({ id: 'home.moving.club.body', message: "A community gives each topic a channel and each channel its threads. Decide whether members need an account or may join with a display name, and choose the admins who handle reports and bans." }),
    to: '/features/groups-and-communities',
  },
  {
    key: 'event',
    title: translate({ id: 'home.moving.event.title', message: "People at one event" }),
    body: translate({ id: 'home.moving.event.body', message: "An anonymous room needs only its link, so nobody signs up. Each message goes 10 days after it's sent by default; keep the room from an account if people will want to read it later." }),
    to: '/features/anonymous-chats',
  },
  {
    key: 'visitors',
    title: translate({ id: 'home.moving.visitors.title', message: "Visitors to your website" }),
    body: translate({ id: 'home.moving.visitors.body', message: "The widget shows an anonymous room, or a display-name channel in a community marked \"Anonymous allowed\", on a site you run. List up to 20 websites allowed to show it; until you add one, any website can." }),
    to: '/features/embeddable-widget',
  },
];

/** What AChat doesn't do, so nobody spends an evening looking for it. */
export const NOT_HERE = (): Entry[] => [
  {
    key: 'calls',
    title: translate({ id: 'home.notHere.calls.title', message: "Voice or video calls" }),
    body: translate({ id: 'home.notHere.calls.body', message: "AChat is for messages. If a call is what you need, another app will suit you better today, and the comparisons put AChat beside them." }),
    to: '/compare',
    linkTitle: translate({ id: 'home.notHere.calls.link', message: "AChat beside other chat apps" }),
  },
  {
    key: 'untraceable',
    title: translate({ id: 'home.notHere.untraceable.title', message: "A way to be untraceable" }),
    body: translate({ id: 'home.notHere.untraceable.body', message: "Anonymous means no account and no phone number. Your device still connects to AChat's servers as it would to any website, and AChat records your display name, your messages and a device ID used in that room." }),
    to: '/features/anonymous-chats',
  },
  {
    key: 'copy',
    title: translate({ id: 'home.notHere.copy.title', message: "A spare copy of your encrypted history" }),
    body: translate({ id: 'home.notHere.copy.body', message: "Apart from recovery help's sealed copy, AChat holds nothing that can restore your history. With recovery help off, losing the key and every linked device means the AChat team can't bring it back either." }),
    to: '/features/passwords-and-encryption',
  },
  {
    key: 'unsee',
    title: translate({ id: 'home.notHere.unsee.title', message: "A way to take back what someone saw" }),
    body: translate({ id: 'home.notHere.unsee.body', message: "Deleting removes a message from the chat. A screenshot, a saved file or a copy someone already made stays with them." }),
    to: '/features/manage-messages',
  },
  {
    key: 'androidPay',
    title: translate({ id: 'home.notHere.androidPay.title', message: "Card payment inside the Android app" }),
    body: translate({ id: 'home.notHere.androidPay.body', message: "Plans are paid on the web, signed in, by bank transfer or by card where card payment is available. The Android app shows your plan and its end date." }),
    to: '/features/plans-and-pricing',
  },
  {
    key: 'reader',
    title: translate({ id: 'home.notHere.reader.title', message: "Anything that reads your encrypted chats for you" }),
    body: translate({ id: 'home.notHere.reader.body', message: "\"Draft help\", \"Speak\" and \"Catch me up\" run only when someone starts them, and never send a message from an end-to-end encrypted chat. No access key or connected assistant can read one either." }),
    to: '/features/ai-help',
  },
];
