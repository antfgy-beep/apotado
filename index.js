const {
  Client,
  Collection,
  GatewayIntentBits,
  Partials
} = require("discord.js");
const config = require("./config");
const { registerCommands } = require("./loaders/commands");
const { registerEvents } = require("./loaders/events");
const logger = require("./utils/logger");
const { applyBranding } = require("./utils/branding");

if (!config.token || config.token.includes("COLOQUE_")) {
  logger.error("Preencha o campo token em config.json antes de iniciar o bot.");
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [
    Partials.Channel,
    Partials.Message,
    Partials.User,
    Partials.GuildMember
  ]
});

client.commands = new Collection();

registerCommands(client);
registerEvents(client);

client.login(config.token).catch((err) => {
  if (err?.code === "TokenInvalid") {
    logger.error("O token informado em config.json e invalido.");
  } else if (err?.message?.toLowerCase().includes("intent")) {
    logger.error("Ative as intents do bot no Discord Developer Portal.");
  } else {
    logger.error("Falha ao iniciar o bot:", err);
  }
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.error("Rejeicao nao tratada:", reason);
});

process.on("uncaughtException", (err) => {
  logger.error("Excecao nao tratada:", err);
});

module.exports = client;
