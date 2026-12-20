const grpc = require('@grpc/grpc-js')
const loader = require('@grpc/proto-loader')
const path = require('node:path')

const sdk = path.resolve(__dirname, '../sdk')
const definition = loader.loadSync('sc/game/telemetry/v1/api.proto', {
  includeDirs: [sdk], keepCase: true, longs: String, enums: String, defaults: true,
})
const { GameTelemetryService } = grpc.loadPackageDefinition(definition).sc.game.telemetry.v1

function place(value) {
  return value ? { id: value.id, display_name: value.display_name } : null
}

const finite = value => Number.isFinite(value) ? value : null

// Only forward fields used for arrival detection, stream health and the
// terminal readout. Nothing here is stored.
function project(raw) {
  const actor = raw.actor?.state
  const loc = actor?.location
  const ship = raw.vehicle?.state
  const vitals = raw.actor?.vitals
  const env = raw.actor?.environment
  return {
    readings: {
      jurisdiction: place(loc?.jurisdiction),
      seated: actor?.locomotion === 'ACTOR_LOCOMOTION_STATE_SEATED',
      gravity: finite(vitals?.gravity), pressure: finite(vitals?.pressure),
      temperature: finite(env?.external_temperature),
      radiation: finite(env?.ambient_radiation_rate),
      breathable: env ? !!env.breathable_atmosphere : null,
      vehicle: ship ? { manufacturer: ship.manufacturer || '', class_name: ship.class_name || '' } : null,
    },
    sequence: raw.header?.sequence ?? null,
    game: raw.game?.state ?? null, menu: raw.game?.menu_open ?? null,
    availability: !raw.actor ? 'NO_ACTOR' : !actor ? 'NO_STATE' : !loc ? 'NO_LOCATION'
      : loc.hierarchy.length ? 'KNOWN' : 'EMPTY',
    hierarchy: loc?.hierarchy.map(place) ?? null,
    quantum: ship?.quantum_travel?.state ?? null,
    speed_m_s: ship?.flight?.instruments?.speed ?? null,
    game_events: raw.events?.events.map(event => event.type) ?? [],
  }
}

module.exports = { grpc, GameTelemetryService, project, place }
