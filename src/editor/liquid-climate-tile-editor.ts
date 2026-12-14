import { html, nothing, type TemplateResult } from 'lit';
import { defaultConfig, normalizeTileConfig, type LiquidClimateConfig, type TapAction, type TileConfig } from '../config';
import { domainOf } from '../domain';
import { migrateConfig } from '../migrate';
import { LiquidClimateCardEditor } from './liquid-climate-card-editor';

/** Tile editor: the dial editor's setup, write delay and look, plus what a tap does. */
export class LiquidClimateTileEditor extends LiquidClimateCardEditor {
  protected override _card = 'tile';

  override setConfig(raw: Record<string, unknown>): void {
    const migrated = migrateConfig(raw ?? {});
    this._config = normalizeTileConfig(migrated);
    this._keepUnknown(migrated, this._config);
  }

  protected override _defaults(entity: string): Record<string, unknown> {
    return { ...defaultConfig(entity), type: 'custom:liquid-climate-tile', tap_action: 'sheet' };
  }

  protected override render(): TemplateResult {
    const cfg = this._config as TileConfig | undefined;
    if (!cfg || !this.hass) return html``;
    return html`
      ${this._moved()}
      <div class="body">
        ${this._head('entity', 'editor.tabSetup')}
        ${this._setup(cfg)}
        ${this._seg<TapAction>(
          this._t('editor.tapOnName'),
          [
            ['sheet', this._t('editor.tapDial')],
            ['more-info', this._t('editor.tapMoreInfo')],
            ['none', this._t('editor.tapNothing')],
          ],
          cfg.tap_action,
          (v) => this._fire((c) => ({ ...c, tap_action: v }) as LiquidClimateConfig),
          this._help('tap-action', 'editor.tapOnName'),
        )}
        ${this._head('sensors', 'editor.tabSensors')}
        <span class="hint">${this._t('editor.tileSensorsHint')}</span>
        ${this._sensors(this._sensorSource(cfg), this._setSensor, this._registryOf)}
        ${this._head('controls', 'editor.tabControls')}
        <span class="hint">${this._t('editor.tileControlsHint')}</span>
        ${domainOf(cfg.entity) === 'climate' ? this._modesToggles(this._capsOf(cfg.entity, cfg), cfg.controls, this._setControls) : nothing}
        ${this._historySwitch(cfg)}
        ${this._writeDelay(cfg)}
        ${this._statusRows(cfg)}
        ${this._head('look', 'editor.tabLook')}
        ${this._look(cfg)}
      </div>
      ${this._footer()}
    `;
  }
}

if (!customElements.get('liquid-climate-tile-editor')) customElements.define('liquid-climate-tile-editor', LiquidClimateTileEditor);

declare global {
  interface HTMLElementTagNameMap {
    'liquid-climate-tile-editor': LiquidClimateTileEditor;
  }
}
