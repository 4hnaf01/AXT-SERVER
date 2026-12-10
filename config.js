/* AXT SERVER configuration. Edit server details here. */
const CONFIG = {
  name: "   AXT SERVER",
  about: { createdBy: "NotAhnafXD", createdOn: "10 December 2026", lastUpdated: "10 December 2026", version: "v1.0" },  // createdOn: add the real date
  shortName: "AXT.",          // short logo text in the navbar
  tagline: "Play, build, and compete in an exciting Minecraft world. Join the adventure today!",
  footerDesc: "AXT SERVER is a Java and Bedrock SMP community. Build, explore and compete with friends.",
  bannerImage: "images/banner.jpg",
  nav: [["Home","#home"],["Servers","#servers"],["Community","#community"],["Creators","#creators"]],
  servers: [
    /* ══════ SERVER 1 ══════  (copy a whole { ... }, block to add a new server) */
    {
      name: "AXT NETWORK",
      logo: "images/axtnetwork.png",                 // e.g. "images/surVival.png"  ("" = first letter of the name)
      ip: "axtnetwork.aterson.me",
      port: 25565,              // number, or "" to hide the port
      edition: "Java",          // "Java" or "Bedrock"
      online: true,             // true = Online, false = Offline
      categories: [["JAVA","blue"],["SURVIVAL","green"],["SMP","purple"]],  // [text, colour]  colours: blue green purple orange red
      accent: "",               // name & hover colour for this card, e.g. "#19F1FB"  ("" = default cyan)
      button: "JOIN"            // text on the button
    },
        /* ══════ SERVER 2 ══════ */
    {
      name: "AXT SMP",
      logo: "images/axtsmp.png",
      ip: "axtsmp.aternos.me",
      port: 19132,
      edition: "BEDROCK",
      online: true,
      categories: [["BEDROCK","blue"],["SURVIVAL","green"],["SMP","purple"]],
      accent: "",
      button: "JOIN"
    },
        /* ══════ SERVER 3 ══════ */
    {
      name: "AXT HARDCORE",
      logo: "images/axthardcore.png",
      ip: "axthardcore.aternos.me",
      port: 19132,
      edition: "BEDROCK",
      online: true,
      categories: [["BEDROCK","blue"],["HARDCORE","red"],["SMP","purple"]],
      accent: "",
      button: "JOIN"
    },
        /* ══════ SERVER 4 ══════ */
    {
      name: "ATM LEGENDS",
      logo: "images/atmlegends.png",
      ip: "atmlegends.aternos.me",
      port: 19132,
      edition: "BEDROCK",
      online: true,
      categories: [["BEDROCK","blue"],["SURVIVAL","green"],["SMP","purple"]],
      accent: "",
      button: "JOIN"
  },
       /* ══════ SERVER 5 ══════ */
    {
      name: "AXT PVPZONE",
      logo: "images/axtpvpzone.png",
      ip: "axtpvpzone.aternos.me",
      port: 19132,
      edition: "BEDROCK",
      online: true,
      categories: [["BEDROCK","blue"],["SURVIVAL","green"],["PVP","red"]],
      accent: "",
      button: "JOIN"
  }
  ],
  community: [ // more cards can be added. icon: "discord" | "youtube" | "instagram" | "facebook" | any emoji. handle = text under the name
    {icon:"discord", name:"AXT Discord", handle:"axtserver", desc:"Chat with players, get support and join events.", button:"Join Discord", url:"https://discord.gg/5hX2YjtTP", color:"#5865F2"}
  ],
  creators: [  // more creators/platforms can be added
    {icon:"youtube", platform:"YouTube", name:"@notahnafxd", desc:"Gameplay, trailers and tutorials.", url:"https://youtube.com/@notahnafxd", color:"#ff0033"},
    {icon:"instagram", platform:"Instagram", name:"@notahnafxd", desc:"Screenshots, news and behind the scenes.", url:"https://instagram.com/notahnafxd", color:"#d6249f"}
  ],
  readme: [    // [heading, text or [list items]]
    ["About", "AXT SERVER is a community Java and Bedrock Edition survival, Hardcore SMP."],
    ["Rules", ["Be respectful to every player.","No cheating, x-ray or exploits.","No griefing or stealing.","No spam or advertising."]],
    ["How to Join Java", ["Open Minecraft Java Edition.","Go to Multiplayer → Add Server.","Paste the server IP and press Join."]],
    ["How to Join Bedrock/PE", ["Open Minecraft Bedrock/PE Edition.","Go to Servers → Add Server.","Paste the server IP-Address and press Add server."]],
    ["Announcements", ["Want to join our server? Please contact the Server Admin or Creator to request access.","Access is granted only after approval. Unauthorized access is not permitted."]]
    ["Announcements", "No New Announcements."]
  ],
  /* AUTH: real accounts via Firebase Authentication (free). Setup:
     1) console.firebase.google.com → create project → Build → Authentication → enable Email/Password
     2) Project settings → Your apps → Web app → copy the config below
     3) Authentication → Settings → Authorized domains → add your website domain
     Passwords are hashed and stored by Firebase; this site never sees or stores them. */
  firebase: {
    apiKey: "AIzaSyADqfr_Tdvlf-F353zdoX9RPMdjulDTESI",
    authDomain: "axt-server.firebaseapp.com",
    projectId: "axt-server",
    storageBucket: "axt-server.firebasestorage.app",
    messagingSenderId: "953014171342",
    appId: "1:953014171342:web:9df1934749d0940b57829f",
    measurementId: "G-J5NGDHDPT6"
  }
};
