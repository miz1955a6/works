# 立ち絵の 3D モデル

## いま本編で使っているモデル（VRoid Hub）

| ファイル | 元のモデル | 作者 | 商用利用 | 改変・再配布 | クレジット表記 |
|---|---|---|---|---|---|
| `aoi-vroid.vrm` | おさげちゃん（https://hub.vroid.com/characters/1340790484975799686/models/6222251748711609893） | Iwashi | 可（法人も可） | 可 | 不要 |
| `minato-vroid.vrm` | 桜田 史利矢（https://hub.vroid.com/characters/6912965120285194650/models/2261505926203110716） | VRoid プロジェクト | 可（法人も可） | 可 | 不要 |

どちらも VRoid Hub の利用条件（モデルの VRM の中にも同じ条件が入っている）。影絵として描くため、`tools/strip-textures.mjs` でテクスチャを抜いている。
クレジット表記は不要だが、作品内のクレジットには作者名を載せている。

## 以前のモデル（3D ビューで見比べる用）

体は MakeHuman の人体（CC0）から作り、顔と髪は VRM コンソーシアムのサンプルモデル（https://github.com/vrm-c/vrm-specification/tree/master/samples）から付け替えている。
影絵として描くため、`tools/strip-textures.mjs` でテクスチャを抜いている（形・骨・メタ情報はそのまま）。
ライセンス：VRM Public License 1.0（https://vrm.dev/licenses/1.0/）

| ファイル | 元のモデル | 著作者 | 商用利用 | 改変・再配布 | クレジット表記 |
|---|---|---|---|---|---|
| `aoi.vrm` の体・骨・重み・浴衣 | MakeHuman の人体（`tools/mh-figure.py` で生成） | MakeHuman community | CC0 1.0 | 可 | 不要 |
| `aoi.vrm` の顔・髪 | VRM1_Constraint_Twist_Sample（`tools/assets/aoi-source.vrm`） | (c) 2022 pixiv Inc.（VRM Public License 1.0） | 可（法人も可） | 可 | 不要 |
| `minato.vrm` の体・骨・重み | MakeHuman の人体（`tools/mh-figure.py` で生成） | MakeHuman community | CC0 1.0 | 可 | 不要 |
| `minato.vrm` の T シャツ | toigo_basic_tucked_t-shirt（`tools/assets/clothes/`） | MRT（MakeHuman community） | CC0 1.0 | 可 | 不要 |
| `minato.vrm` のハーフパンツ | elvs_male_trouser_short_1（`tools/assets/clothes/`。ベルトの鎖は外した） | Elvaerwyn（MakeHuman community） | CC BY 4.0 | 可 | **必要** |
| `minato.vrm` の顔・頭・髪 | Seed-san（`tools/assets/minato-source.vrm`） | VirtualCast, Inc.（VRM Public License 1.0） | 可（法人も可） | 可 | **必要** |

作品内では表紙にクレジットを出している。
反社会的・憎悪表現への利用は、aoi.vrm（pixiv）では認められていない。
