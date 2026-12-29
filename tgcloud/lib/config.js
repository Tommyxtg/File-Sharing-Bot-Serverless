// The starting settings. Only ADMINS is required here: the people listed in it are the owners,
// and they can change the rest in the bot with /settings. What is saved there wins over this file.
export const config = {
  // Telegram user ids of the admins. The first one is shown as the owner in "About Me".
  ADMINS: [6838036467],

  // Address of the settings page, for /settings. `npx tgcloud push` prints it: https://app<id>.tgcloud.ai/
  APP_URL: 'https://app9005952039:OedGo3SB2p9b4rrAk6wTukthdT3wBKU-P5EXP_qwY6U.tgcloud.ai/',

  // The channel that stores the files. The bot must be an admin there.
  // Links point into this channel, so changing it later breaks every existing link.
  CHANNEL_ID: 0,

  // true lets everyone store files and get links, not only admins.
  PUBLIC_SHARING: false,

  // true keeps links made by the original Python bot working (same bot and same channel only).
  // Those links are guessable: anyone who has one can work out the links to your other files.
  OLD_LINKS: false,

  // true stops people from forwarding and saving the files.
  PROTECT_CONTENT: false,

  // Seconds until delivered files are deleted, at most 86400 (24 hours). 0 turns it off.
  AUTO_DELETE_TIME: 0,

  // true leaves out the share buttons under posts in the storage channel.
  DISABLE_CHANNEL_BUTTON: false,

  // Caption for documents, videos, audio and GIFs. '' keeps the original caption.
  // HTML, with {filename} and {previouscaption}.
  CUSTOM_CAPTION: '',

  // Photo shown with the start message: a URL or a file_id. '' sends text only.
  START_PIC: '',

  // HTML, with {first}, {last}, {username}, {mention} and {id}.
  START_MESSAGE:
    'Hello {first}\n\nI can store private files in Specified Channel and other users can access it from special link.',
  FORCE_SUB_MESSAGE: 'Hello {first}\n\n<b>You need to join the chats below to use me.</b>',

  // HTML. {time} is shown as a live countdown, like "in 10 minutes".
  AUTO_DELETE_MSG: 'These files will be deleted {time}. Please save anything you need before then.',
  AUTO_DEL_SUCCESS_MSG: 'Your files have been deleted. Thank you for using our service. ✅',

  // Reply to any other message. '' stays silent.
  USER_REPLY_TEXT: "❌ Don't send me messages directly, I'm only a File Share bot!",
};
