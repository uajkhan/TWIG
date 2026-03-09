'use strict';

const { bootstrap } = require('./bootstrap');

module.exports = {
  register(/* { strapi } */) {},

  async bootstrap({ strapi }) {
    await bootstrap(strapi);
  },
};
