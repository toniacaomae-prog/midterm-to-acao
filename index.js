const express = requires('express')
const app = express();
const PORT = 3001;

let videoGames = [
  { id: 201, title: "Mobile legends", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  { id: 202, title: "Minecraft", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  { id: 203, title: "The Witcher", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  { id: 204, title: "Eldin Ring", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  { id: 205, title: "The legend of Helda", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  { id: 206, title: "Cyberpunk", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  { id: 207, title: "Animal Crossing", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  { id: 208, title: "Grahnd Theft", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  { id: 20, title: "Red Dead", platform: "multi=platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios"},
  