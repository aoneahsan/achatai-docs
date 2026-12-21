import { translate } from '@docusaurus/Translate';
import type { Entry, Term } from './entries';

/*
 * The docs home's troubleshooting map (what you see, why, and the guide that fixes it) and its glossary. Like
 * entries.ts, each line comes from the guide it links to.
 */

/** What a reader sees when something isn't working, the likely reason, and the guide with the fix. */
export const WHEN_STUCK = (): Entry[] => [
  {
    key: 'waiting',
    title: translate({ id: 'home.stuck.waiting.title', message: "A message still says \"Waiting to send\"" }),
    body: translate({ id: 'home.stuck.waiting.body', message: "This device is offline. The message waits in the \"Outbox\" and sends in order when the connection returns, never twice. If some can't send, retry them or discard the ones you no longer need." }),
    to: '/features/search-and-history',
  },
  {
    key: 'alerts',
    title: translate({ id: 'home.stuck.alerts.title', message: "Notifications never arrive" }),
    body: translate({ id: 'home.stuck.alerts.body', message: "Check that you chose \"Allow notifications\" in \"Account\", then \"Preferences\", and that the chat isn't muted. A device can allow notifications without receiving them yet; AChat says so and lets you try again." }),
    to: '/features/notifications-and-email',
  },
  {
    key: 'history',
    title: translate({ id: 'home.stuck.history.title', message: "A new device shows no older messages" }),
    body: translate({ id: 'home.stuck.history.body', message: "While it says \"Bringing your chats across\", the history is still arriving. If it never comes, the device is still linked: restore the earlier messages with your recovery key from \"Account\", then \"Recovery\"." }),
    to: '/features/devices-and-recovery',
  },
  {
    key: 'lost',
    title: translate({ id: 'home.stuck.lost.title', message: "I lost my phone" }),
    body: translate({ id: 'home.stuck.lost.body', message: "From another linked device, open \"Account\", then \"Devices\", and remove it. That signs it out and stops new messages reaching it, but what's already on it stays there, so lock or erase the phone through its own settings if you can." }),
    to: '/features/devices-and-recovery',
  },
  {
    key: 'everything',
    title: translate({ id: 'home.stuck.everything.title', message: "I lost every device and my recovery key" }),
    body: translate({ id: 'home.stuck.everything.body', message: "Sign in on a new device, open \"Account\", then \"Recovery\", and choose \"Request recovery\". After two-step verification and a seven-day wait, choose \"Restore history\". If recovery help was off, the history can't come back." }),
    to: '/features/devices-and-recovery#recovery-help',
  },
  {
    key: 'signedOut',
    title: translate({ id: 'home.stuck.signedOut.title', message: "I signed out and my chats left this device" }),
    body: translate({ id: 'home.stuck.signedOut.body', message: "Signing out removes your chats from that device, and any messages still waiting to send. To read them there again, use your recovery key, another linked device, or recovery help while it's on." }),
    to: '/features/devices-and-recovery',
  },
  {
    key: 'password',
    title: translate({ id: 'home.stuck.password.title', message: "A room keeps refusing its password" }),
    body: translate({ id: 'home.stuck.password.body', message: "Everyone needs the room's password to join and read it. Too many wrong tries in a row make you wait some minutes before you can try again, so ask the person who shared the link to send the password once more." }),
    to: '/features/passwords-and-encryption',
  },
  {
    key: 'name',
    title: translate({ id: 'home.stuck.name.title', message: "The display name I want is taken" }),
    body: translate({ id: 'home.stuck.name.body', message: "A display name can't match anyone else's in the same room. Pick another one of 1 to 24 characters; you can change it later." }),
    to: '/features/anonymous-chats',
  },
  {
    key: 'expired',
    title: translate({ id: 'home.stuck.expired.title', message: "A room's older messages have gone" }),
    body: translate({ id: 'home.stuck.expired.body', message: "Each room message is deleted a set number of days after it's sent, 10 by default. Someone with an account can keep the room, so the messages still there stay until its kept-until date." }),
    to: '/features/keep-chats-and-accounts',
  },
  {
    key: 'search',
    title: translate({ id: 'home.stuck.search.title', message: "Search can't find a message" }),
    body: translate({ id: 'home.stuck.search.body', message: "Search looks only at messages already on this device. Trash, archived chats, groups you've left and chats that are closed for now aren't searched, and the search page says how many chats it covers." }),
    to: '/features/search-and-history',
  },
  {
    key: 'file',
    title: translate({ id: 'home.stuck.file.title', message: "A file won't attach" }),
    body: translate({ id: 'home.stuck.file.body', message: "Your plan sets how large one file can be and how much file storage a chat can hold. When a chat reaches its limit, new files there are refused and messages carry on. \"Account\", then \"Storage\", shows both." }),
    to: '/features/file-sharing',
  },
  {
    key: 'deleted',
    title: translate({ id: 'home.stuck.deleted.title', message: "I deleted something by mistake" }),
    body: translate({ id: 'home.stuck.deleted.body', message: "Open that chat's Trash. Anyone in the chat can restore a message deleted for everyone, for 30 days by default, and a deleted chat waits in Trash too." }),
    to: '/features/manage-messages',
  },
  {
    key: 'location',
    title: translate({ id: 'home.stuck.location.title', message: "A chat won't open and asks about my location" }),
    body: translate({ id: 'home.stuck.location.body', message: "That chat has device and location history on. It needs a connection and your agreement before it opens; say no and it stays closed, while your other chats carry on as before." }),
    to: '/features/location-history',
  },
  {
    key: 'delete',
    title: translate({ id: 'home.stuck.delete.title', message: "I can't sign in, and I want my account deleted" }),
    body: translate({ id: 'home.stuck.delete.body', message: "The delete account page explains how to ask the AChat team, writing from the Google email address your account uses." }),
    to: '/features/keep-chats-and-accounts#delete-your-account',
  },
  {
    key: 'unwanted',
    title: translate({ id: 'home.stuck.unwanted.title', message: "Someone keeps messaging me" }),
    body: translate({ id: 'home.stuck.unwanted.body', message: "Block them: a blocked person can't message you or send you requests, and isn't told. A request from someone you don't know can also be reported, with a reason you choose." }),
    to: '/features/personal-chats-and-contacts',
  },
  {
    key: 'codes',
    title: translate({ id: 'home.stuck.codes.title', message: "My phone with the authenticator app is gone" }),
    body: translate({ id: 'home.stuck.codes.body', message: "Use one of your ten recovery codes in place of the six digits; each works once, and AChat emails you whenever one is used. Then open \"Account\", then \"Security\", to see how many are left or make a new set." }),
    to: '/developers/two-step-sign-in',
  },
  {
    key: 'google',
    title: translate({ id: 'home.stuck.google.title', message: "I think someone got into my Google account" }),
    body: translate({ id: 'home.stuck.google.body', message: "With two-step sign-in on, they still can't open your AChat account without the code from your app. Check \"Account\", then \"Devices\", and remove any device you don't recognise." }),
    to: '/developers/two-step-sign-in',
  },
  {
    key: 'storage',
    title: translate({ id: 'home.stuck.storage.title', message: "AChat takes up too much room on this device" }),
    body: translate({ id: 'home.stuck.storage.body', message: "\"Account\", then \"Storage\", shows what's saved here. \"Clear saved copies\" removes saved chats and files, which download again when you open them online, and leaves your outbox alone." }),
    to: '/features/search-and-history',
  },
];

/** Words the guides use that aren't button names. */
export const TERMS = (): Term[] => [
  {
    key: 'outbox',
    term: translate({ id: 'home.terms.outbox.term', message: "Outbox" }),
    def: translate({ id: 'home.terms.outbox.def', message: "Where messages you write offline wait, marked \"Waiting to send\", until a connection returns." }),
  },
  {
    key: 'requests',
    term: translate({ id: 'home.terms.requests.term', message: "Message requests" }),
    def: translate({ id: 'home.terms.requests.def', message: "Messages from people who aren't your contacts. They wait here until you accept, block or report." }),
  },
  {
    key: 'displayName',
    term: translate({ id: 'home.terms.displayName.term', message: "Display name" }),
    def: translate({ id: 'home.terms.displayName.def', message: "The name of 1 to 24 characters you use in one anonymous room. No two people in the same room can share it." }),
  },
  {
    key: 'roomId',
    term: translate({ id: 'home.terms.roomId.term', message: "Room ID" }),
    def: translate({ id: 'home.terms.roomId.def', message: "The 8 to 20 lowercase letters, numbers and dashes that name a room. \"Join room\" takes it in place of a link." }),
  },
  {
    key: 'keptUntil',
    term: translate({ id: 'home.terms.keptUntil.term', message: "Kept-until date" }),
    def: translate({ id: 'home.terms.keptUntil.def', message: "The day a kept room's history lasts until. The keeper can extend it back to their plan's full length, counted from today." }),
  },
  {
    key: 'trash',
    term: translate({ id: 'home.terms.trash.term', message: "Trash" }),
    def: translate({ id: 'home.terms.trash.def', message: "Each chat's holding place for deleted messages and chats, 30 days by default, never longer than the chat's own history." }),
  },
  {
    key: 'securityCode',
    term: translate({ id: 'home.terms.securityCode.term', message: "Security code" }),
    def: translate({ id: 'home.terms.securityCode.def', message: "A code two of your linked devices can both show. Matching codes mean the link is yours." }),
  },
  {
    key: 'recoveryKey',
    term: translate({ id: 'home.terms.recoveryKey.term', message: "Recovery key" }),
    def: translate({ id: 'home.terms.recoveryKey.def', message: "Shown once. Entered on a new device, it restores your encrypted history." }),
  },
  {
    key: 'recoveryHelp',
    term: translate({ id: 'home.terms.recoveryHelp.term', message: "Recovery help" }),
    def: translate({ id: 'home.terms.recoveryHelp.def', message: "A sealed copy of your history key, used only after two-step verification and a seven-day wait. It's on unless you turn it off." }),
  },
  {
    key: 'recoveryCodes',
    term: translate({ id: 'home.terms.recoveryCodes.term', message: "Recovery codes" }),
    def: translate({ id: 'home.terms.recoveryCodes.def', message: "Ten codes from two-step sign-in, each working once, for the day the phone with your authenticator app is lost." }),
  },
  {
    key: 'allowance',
    term: translate({ id: 'home.terms.allowance.term', message: "Allowance" }),
    def: translate({ id: 'home.terms.allowance.def', message: "A plan limit: file size, files per chat, how many rooms you keep and for how long." }),
  },
  {
    key: 'accessKey',
    term: translate({ id: 'home.terms.accessKey.term', message: "Access key" }),
    def: translate({ id: 'home.terms.accessKey.def', message: "A key you make for the API. It reaches your own account, and only for what you tick." }),
  },
  {
    key: 'channel',
    term: translate({ id: 'home.terms.channel.term', message: "Community channel" }),
    def: translate({ id: 'home.terms.channel.def', message: "A topic inside a community, with its own threads. Channels aren't end-to-end encrypted." }),
  },
  {
    key: 'twoStep',
    term: translate({ id: 'home.terms.twoStep.term', message: "Two-step sign-in" }),
    def: translate({ id: 'home.terms.twoStep.def', message: "A six-digit code from an authenticator app, asked for after Google signs you in. It's optional on every plan." }),
  },
  {
    key: 'disappearing',
    term: translate({ id: 'home.terms.disappearing.term', message: "Disappearing messages" }),
    def: translate({ id: 'home.terms.disappearing.def', message: "A chat setting that removes new messages 1 minute, 1 hour or 1 day after they're sent." }),
  },
  {
    key: 'keeper',
    term: translate({ id: 'home.terms.keeper.term', message: "Keeper" }),
    def: translate({ id: 'home.terms.keeper.def', message: "The person with an account who keeps a room. Everyone in the room can see who it is, and the keeper's own messages there stay unlinked from the account." }),
  },
];
