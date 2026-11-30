(window.MAP_STYLES = window.MAP_STYLES || {})['1_light'] = {
  "version": 8,
  "name": "Findmykids Vibrant Light",
  "metadata": {
    "maputnik:renderer": "mlgljs"
  },
  "zoom": 14,
  "light": {
    "anchor": "map",
    "color": "rgba(247, 244, 232, 1)",
    "position": [
      1.5,
      315,
      45
    ],
    "intensity": 0.25
  },
  "projection": {
    "type": [
      "interpolate",
      [
        "linear"
      ],
      [
        "zoom"
      ],
      4,
      "vertical-perspective",
      5,
      "mercator"
    ]
  },
  "sources": {
    "FMKnatural": {
      "type": "raster",
      "tiles": [
        "https://cdn-static.findmykids.org/tiles/relief_v3_light/{z}/{x}/{y}.webp"
      ],
      "minzoom": 0,
      "maxzoom": 8,
      "scheme": "xyz",
      "tileSize": 256
    },
    "VTiles": {
      "type": "vector",
      "url": "https://cdn-tl-orig.findmykids.org/planet"
    },
    "mapterhorn": {
      "type": "raster-dem",
      "tiles": [
        "https://tiles.mapterhorn.com/{z}/{x}/{y}.webp"
      ],
      "minzoom": 0,
      "maxzoom": 14,
      "tileSize": 512,
      "encoding": "terrarium"
    },
    "GoogleMapsRaster": {
      "type": "raster",
      "tiles": [
        "https://khms0.google.com/kh/v=1016?x={x}&y={y}&z={z}",
        "https://khms1.google.com/kh/v=1016?x={x}&y={y}&z={z}",
        "https://khms2.google.com/kh/v=1016?x={x}&y={y}&z={z}",
        "https://khms3.google.com/kh/v=1016?x={x}&y={y}&z={z}"
      ],
      "minzoom": 0,
      "maxzoom": 24,
      "scheme": "xyz",
      "tileSize": 256
    },
    "pins": {
      "type": "geojson",
      "data": {
        "type": "FeatureCollection",
        "features": []
      },
      "cluster": true,
      "clusterMaxZoom": 17,
      "clusterRadius": 50
    },
    "clusters": {
      "type": "geojson",
      "cluster": false,
      "data": {
        "type": "FeatureCollection",
        "features": []
      }
    },
    "safe-zones": {
      "type": "geojson",
      "data": {
        "type": "FeatureCollection",
        "features": []
      }
    },
    "minor-pins": {
      "type": "geojson",
      "cluster": false,
      "data": {
        "type": "FeatureCollection",
        "features": []
      }
    },
    "pin-routes": {
      "type": "geojson",
      "cluster": false,
      "data": {
        "type": "FeatureCollection",
        "features": []
      }
    },
    "predict-routes": {
      "type": "geojson",
      "cluster": false,
      "data": {
        "type": "FeatureCollection",
        "features": []
      }
    },
    "predict-statuses": {
      "type": "geojson",
      "cluster": false,
      "data": {
        "type": "FeatureCollection",
        "features": []
      }
    },
    "pin-route-anim": {
      "type": "geojson",
      "cluster": false,
      "data": {
        "type": "FeatureCollection",
        "features": []
      }
    },
    "subway": {
      "type": "vector",
      "tiles": [
        "https://cdn-static.findmykids.org/tiles/subway_v1/{z}/{x}/{y}.pbf"
      ],
      "minzoom": 8,
      "maxzoom": 14
    }
  },
  "sprite": "https://cdn-static.findmykids.org/tiles/sprite/sdf/v1/sprite",
  "glyphs": "https://cdn-static.findmykids.org/tiles/glyphs/{fontstack}/{range}.pbf",
  "layers": [
    {
      "id": "bg",
      "type": "background",
      "minzoom": 0,
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "background-color": "#F8FAF7"
      }
    },
    {
      "id": "park",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "park",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "in",
          "class",
          "national_park",
          "nature_reserve",
          "protected_area"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "fill-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          10,
          1
        ],
        "fill-color": "#BFE9AF"
      }
    },
    {
      "id": "landuse_residential",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "landuse",
      "minzoom": 6,
      "maxzoom": 19,
      "filter": [
        "all",
        [
          "==",
          "class",
          "residential"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "fill-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          7,
          1,
          13.5,
          1
        ],
        "fill-color": "#F3F6F1"
      }
    },
    {
      "id": "landuse_special",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "landuse",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "in",
          "class",
          "hospital",
          "university",
          "school",
          "kindergarten",
          "industrial",
          "commercial",
          "railway",
          "retail",
          "stadium",
          "track",
          "pitch",
          "garages",
          "cemetery"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "fill-sort-key": [
          "match",
          [
            "get",
            "class"
          ],
          "stadium",
          1,
          "pitch",
          2,
          "track",
          3,
          0
        ]
      },
      "paint": {
        "fill-color": [
          "case",
          [
            "==",
            [
              "get",
              "class"
            ],
            "hospital"
          ],
          "#FBE1E5",
          [
            "==",
            [
              "get",
              "class"
            ],
            "school"
          ],
          "#DDE9FA",
          [
            "==",
            [
              "get",
              "class"
            ],
            "kindergarten"
          ],
          "#DDE9FA",
          [
            "==",
            [
              "get",
              "class"
            ],
            "university"
          ],
          "#DDE9FA",
          [
            "==",
            [
              "get",
              "class"
            ],
            "industrial"
          ],
          "#EBEDF4",
          [
            "==",
            [
              "get",
              "class"
            ],
            "commercial"
          ],
          "#EBEDF4",
          [
            "==",
            [
              "get",
              "class"
            ],
            "railway"
          ],
          "#EBEDF4",
          [
            "==",
            [
              "get",
              "class"
            ],
            "retail"
          ],
          "#EBEDF4",
          [
            "==",
            [
              "get",
              "class"
            ],
            "stadium"
          ],
          "#B0DFB3",
          [
            "==",
            [
              "get",
              "class"
            ],
            "pitch"
          ],
          "#B0DFB3",
          [
            "==",
            [
              "get",
              "class"
            ],
            "garages"
          ],
          "#EBEDF4",
          [
            "==",
            [
              "get",
              "class"
            ],
            "cemetery"
          ],
          "#BFE9AF",
          [
            "==",
            [
              "get",
              "class"
            ],
            "track"
          ],
          "#EBEDF4",
          "#EBEDF4"
        ],
        "fill-opacity": 1
      }
    },
    {
      "id": "landuse_outline",
      "type": "line",
      "source": "VTiles",
      "source-layer": "landuse",
      "minzoom": 13,
      "filter": [
        "all",
        [
          "in",
          "class",
          "hospital",
          "university",
          "school",
          "kindergarten",
          "pitch",
          "track"
        ]
      ],
      "layout": {
        "line-sort-key": [
          "match",
          [
            "get",
            "class"
          ],
          "pitch",
          1,
          "track",
          2,
          0
        ]
      },
      "paint": {
        "line-color": [
          "match",
          [
            "get",
            "class"
          ],
          "school",
          "#C8D2CF",
          "kindergarten",
          "#C8D2CF",
          "university",
          "#C8D2CF",
          "hospital",
          "#C8D2CF",
          "pitch",
          "#C8D2CF",
          "track",
          "#C8D2CF",
          "#C8D2CF"
        ],
        "line-opacity": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          13,
          0,
          14,
          1
        ]
      }
    },
    {
      "id": "landcover_all",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "landcover",
      "minzoom": 2,
      "filter": [
        "all",
        [
          "in",
          "class",
          "ice",
          "grass",
          "wood",
          "sand",
          "farmland"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "fill-sort-key": [
          "case",
          [
            "==",
            [
              "get",
              "class"
            ],
            "farmland"
          ],
          1,
          [
            "==",
            [
              "get",
              "class"
            ],
            "ice"
          ],
          1,
          [
            "==",
            [
              "get",
              "class"
            ],
            "sand"
          ],
          1,
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "park"
            ]
          ],
          2,
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "garden"
            ]
          ],
          4,
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "allotments"
            ]
          ],
          4,
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "village_green"
            ]
          ],
          3,
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "flowerbed"
            ]
          ],
          5,
          [
            "==",
            [
              "get",
              "class"
            ],
            "grass"
          ],
          3,
          [
            "==",
            [
              "get",
              "class"
            ],
            "wood"
          ],
          6,
          1
        ]
      },
      "paint": {
        "fill-color": [
          "case",
          [
            "==",
            [
              "get",
              "class"
            ],
            "ice"
          ],
          "#F4FAFD",
          [
            "==",
            [
              "get",
              "class"
            ],
            "sand"
          ],
          "#F8EACB",
          [
            "==",
            [
              "get",
              "class"
            ],
            "farmland"
          ],
          "#DCECC0",
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "park"
            ]
          ],
          "#BFE9AF",
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "garden"
            ]
          ],
          "#BFE9AF",
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "allotments"
            ]
          ],
          "#BFE9AF",
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "village_green"
            ]
          ],
          "#BFE9AF",
          [
            "all",
            [
              "==",
              [
                "get",
                "class"
              ],
              "grass"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "flowerbed"
            ]
          ],
          "#BFE9AF",
          [
            "==",
            [
              "get",
              "class"
            ],
            "grass"
          ],
          "#CBEFBB",
          [
            "==",
            [
              "get",
              "class"
            ],
            "wood"
          ],
          "#94D5A3",
          "rgba(0, 0, 0, 0)"
        ],
        "fill-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          2,
          [
            "match",
            [
              "get",
              "class"
            ],
            "sand",
            1,
            "ice",
            0,
            "wood",
            0,
            "grass",
            1,
            0
          ],
          6,
          [
            "match",
            [
              "get",
              "class"
            ],
            "sand",
            1,
            "ice",
            0.7,
            "wood",
            0,
            "grass",
            0,
            0
          ],
          6.1,
          [
            "match",
            [
              "get",
              "class"
            ],
            "sand",
            1,
            "ice",
            1,
            "wood",
            1,
            "grass",
            1,
            0
          ],
          7,
          [
            "match",
            [
              "get",
              "class"
            ],
            "sand",
            1,
            "ice",
            1,
            "wood",
            1,
            "grass",
            1,
            "farmland",
            1,
            0
          ],
          12.2,
          [
            "match",
            [
              "get",
              "class"
            ],
            "sand",
            1,
            "ice",
            1,
            "wood",
            1,
            "grass",
            1,
            "farmland",
            1,
            0
          ]
        ],
        "fill-antialias": false
      }
    },
    {
      "id": "hillshade-mapterhorn",
      "type": "hillshade",
      "source": "mapterhorn",
      "minzoom": 7,
      "maxzoom": 24,
      "layout": {
        "visibility": "none"
      },
      "paint": {
        "hillshade-exaggeration": {
          "stops": [
            [
              1,
              0
            ],
            [
              6,
              0.01
            ],
            [
              15,
              0.02
            ],
            [
              16,
              0.02
            ]
          ]
        },
        "hillshade-shadow-color": [
          "rgba(0, 0, 0, 1)"
        ],
        "hillshade-highlight-color": [
          "rgba(255, 255, 255, 1)"
        ],
        "hillshade-accent-color": "rgba(0, 0, 0, 1)",
        "hillshade-illumination-direction": 335,
        "hillshade-illumination-anchor": "viewport",
        "hillshade-method": "standard"
      }
    },
    {
      "id": "aeroway_fill",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "aeroway",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "in",
          "class",
          "aerodrome",
          "heliport",
          "helipad",
          "apron"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "fill-sort-key": [
          "match",
          [
            "get",
            "class"
          ],
          "aerodrome",
          1,
          "heliport",
          1,
          "apron",
          2,
          "helipad",
          2,
          1
        ]
      },
      "paint": {
        "fill-color": "#EBEDF4",
        "fill-antialias": true
      }
    },
    {
      "id": "natural_earth_shaded_relief",
      "type": "raster",
      "source": "FMKnatural",
      "layout": {
        "visibility": "none"
      },
      "paint": {
        "raster-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          0,
          1,
          6,
          1,
          7,
          0.5,
          8,
          0
        ],
        "raster-saturation": -0.25
      }
    },
    {
      "id": "water",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "water",
      "filter": [
        "all"
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "fill-color": {
          "stops": [
            [
              6,
              "#75C9EE"
            ],
            [
              10,
              "#75C9EE"
            ]
          ]
        }
      }
    },
    {
      "id": "pier",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "Polygon"
        ],
        [
          "==",
          "class",
          "pier"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "fill-color": "#EBEDF4",
        "fill-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "pier_lines",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "class",
          "pier"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#EBEDF4",
        "line-width": 4,
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "waterway_river",
      "type": "line",
      "source": "VTiles",
      "source-layer": "waterway",
      "minzoom": 8,
      "filter": [
        "all",
        [
          "==",
          "class",
          "river"
        ],
        [
          "!in",
          "brunnel",
          "tunnel"
        ]
      ],
      "layout": {
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#60B7E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            1.2
          ],
          [
            "zoom"
          ],
          11,
          0.5,
          20,
          6
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          8,
          0,
          8.5,
          1
        ]
      }
    },
    {
      "id": "tunnel_secondary_tertiary_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 15,
      "filter": [
        "all",
        [
          "in",
          "brunnel",
          "tunnel"
        ],
        [
          "in",
          "class",
          "secondary",
          "tertiary"
        ],
        [
          "!=",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-join": "miter",
        "line-cap": "butt"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          15,
          4,
          17,
          8,
          19,
          40
        ],
        "line-opacity": 1,
        "line-dasharray": [
          0.5,
          0.5
        ]
      }
    },
    {
      "id": "tunnel_secondary_tertiary",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 8,
      "filter": [
        "all",
        [
          "in",
          "brunnel",
          "tunnel"
        ],
        [
          "in",
          "class",
          "secondary",
          "tertiary"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#FDFEFD",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          15,
          6,
          17,
          7,
          19,
          36
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10.7,
          0,
          11.2,
          1
        ]
      }
    },
    {
      "id": "tunnel_motorway_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "in",
          "brunnel",
          "tunnel"
        ],
        [
          "==",
          "class",
          "motorway"
        ]
      ],
      "layout": {
        "line-cap": "butt",
        "line-join": "miter"
      },
      "paint": {
        "line-color": "#A7BBCB",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          15,
          4,
          17,
          8,
          19,
          40
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ],
        "line-dasharray": [
          0.5,
          0.5
        ]
      }
    },
    {
      "id": "tunnel_motorway",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "in",
          "brunnel",
          "tunnel"
        ],
        [
          "==",
          "class",
          "motorway"
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          15,
          6,
          17,
          7,
          19,
          36
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5.7,
          0,
          6.2,
          1
        ]
      }
    },
    {
      "id": "aeroway_taxiway_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "aeroway",
      "minzoom": 13,
      "maxzoom": 19,
      "filter": [
        "all",
        [
          "==",
          "class",
          "taxiway"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#EBEDF4",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          13,
          2,
          19,
          106
        ]
      }
    },
    {
      "id": "aeroway_taxiway",
      "type": "line",
      "source": "VTiles",
      "source-layer": "aeroway",
      "minzoom": 13,
      "maxzoom": 19,
      "filter": [
        "all",
        [
          "==",
          "class",
          "taxiway"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#EBEDF4",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          13,
          1,
          19,
          1
        ]
      }
    },
    {
      "id": "aeroway_runway_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "aeroway",
      "minzoom": 11,
      "filter": [
        "all",
        [
          "in",
          "class",
          "runway"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-sort-key": [
          "match",
          [
            "get",
            "class"
          ],
          "runway",
          2,
          1
        ]
      },
      "paint": {
        "line-color": "#EBEDF4",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          11,
          6,
          19,
          300
        ]
      }
    },
    {
      "id": "aeroway_runway_markings",
      "type": "line",
      "source": "VTiles",
      "source-layer": "aeroway",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "in",
          "class",
          "runway"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#EBEDF4",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          14,
          1,
          19,
          4
        ]
      }
    },
    {
      "id": "road_area_pedestrian",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "transportation",
      "filter": [
        "all",
        [
          "==",
          "$type",
          "Polygon"
        ],
        [
          "==",
          "class",
          "path"
        ],
        [
          "in",
          "subclass",
          "pedestrian",
          "footway"
        ]
      ],
      "paint": {
        "fill-color": "#FFFFFF"
      }
    },
    {
      "id": "road_service_track_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 15,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "service_construction",
          "track_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          1,
          1,
          16,
          4,
          19,
          14
        ],
        "line-offset": 0,
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0,
          16,
          1
        ]
      }
    },
    {
      "id": "road_service_track_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 15,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "service_construction",
          "track_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          1,
          0.75,
          16,
          3,
          19,
          13
        ],
        "line-offset": 0,
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0,
          16,
          1
        ]
      }
    },
    {
      "id": "road_minor_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "minor_construction"
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          10,
          1,
          19,
          55
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "road_minor_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "minor_construction"
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          10,
          0.75,
          19,
          53
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "road_secondary_tertiary_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "secondary_construction",
          "tertiary_construction"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          4,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10.9,
          0,
          11.6,
          1
        ]
      }
    },
    {
      "id": "road_secondary_tertiary_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "secondary_construction",
          "tertiary_construction"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          105
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10.9,
          0,
          11.6,
          1
        ]
      }
    },
    {
      "id": "road_trunk_primary_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary_construction",
          "trunk_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          106
        ],
        "line-blur": 0,
        "line-translate-anchor": "viewport",
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ]
      }
    },
    {
      "id": "road_trunk_primary_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary_construction",
          "trunk_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          105
        ],
        "line-blur": 0,
        "line-translate-anchor": "viewport",
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ],
        "line-color": "#B8C9D6"
      }
    },
    {
      "id": "road_motorway_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "==",
          "class",
          "motorway_construction"
        ],
        [
          "!in",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          4,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5.7,
          0,
          6.2,
          1
        ]
      }
    },
    {
      "id": "road_motorway_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "==",
          "class",
          "motorway_construction"
        ],
        [
          "!in",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          102
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5.7,
          0,
          6.2,
          1
        ]
      }
    },
    {
      "id": "road_path_pedestrian_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 14,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "path",
          "pedestrian",
          "path_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          1,
          1,
          16,
          4,
          19,
          14
        ],
        "line-blur": 0,
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          14,
          0,
          15,
          1
        ]
      }
    },
    {
      "id": "road_service_track_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 14,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "service",
          "track"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          1,
          1,
          16,
          4,
          19,
          14
        ],
        "line-opacity": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          14,
          0,
          16,
          1
        ]
      }
    },
    {
      "id": "road_minor_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "minor"
        ],
        [
          "!=",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "butt",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          10,
          1,
          19,
          55
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12.7,
          0,
          13.2,
          1
        ]
      }
    },
    {
      "id": "road_link_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "!in",
          "class",
          "pedestrian",
          "path",
          "track",
          "service",
          "motorway"
        ],
        [
          "==",
          "ramp",
          1
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-cap": "round",
        "line-join": "round"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          5,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12.7,
          0,
          13.2,
          1
        ]
      }
    },
    {
      "id": "road_secondary_tertiary_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 8,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "secondary",
          "tertiary"
        ],
        [
          "!=",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.5,
          7,
          1,
          10,
          1,
          14,
          5,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10.9,
          0,
          11.6,
          1
        ]
      }
    },
    {
      "id": "road_trunk_primary_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary",
          "trunk"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-join": "bevel",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          1,
          14,
          4,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ]
      }
    },
    {
      "id": "road_motorway_link_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "==",
          "class",
          "motorway"
        ],
        [
          "==",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          4,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          11.7,
          0,
          12.2,
          1
        ]
      }
    },
    {
      "id": "road_motorway_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "==",
          "class",
          "motorway"
        ],
        [
          "!=",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "butt",
        "line-join": "miter"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          4,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ],
        "line-translate-anchor": "map"
      }
    },
    {
      "id": "road_path_pedestrian",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 14,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "path",
          "pedestrian",
          "path_construction"
        ],
        [
          "!in",
          "subclass",
          "steps"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#FFFFFF",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          0,
          0,
          16,
          0.5,
          19,
          1
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0,
          15.5,
          1
        ]
      }
    },
    {
      "id": "road_path_pedestrian_ladder",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 15,
      "filter": [
        "all",
        [
          "==",
          "class",
          "path"
        ],
        [
          "==",
          "subclass",
          "steps"
        ]
      ],
      "layout": {
        "line-join": "bevel",
        "line-cap": "butt",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#FFFFFF",
        "line-dasharray": [
          0.3,
          0.4
        ],
        "line-translate-anchor": "viewport",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          14,
          1,
          19,
          6
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0,
          15.5,
          1
        ]
      }
    },
    {
      "id": "road_service_track",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 14,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "service",
          "track"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#FDFEFD",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          1,
          0.75,
          16,
          3,
          19,
          13
        ],
        "line-offset": 0,
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          14,
          0,
          16,
          1
        ]
      }
    },
    {
      "id": "road_minor",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "minor"
        ]
      ],
      "layout": {
        "line-cap": "butt",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#FDFEFD",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          10,
          0.5,
          19,
          52
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "road_water",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "in",
          "$type",
          "LineString"
        ],
        [
          "==",
          "class",
          "ferry"
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "bevel",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#60B7E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          14,
          1,
          20,
          10
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12.5,
          0,
          13,
          1
        ]
      }
    },
    {
      "id": "road_secondary_tertiary",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "secondary",
          "tertiary"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#FDFEFD",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          4,
          19,
          103
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10.9,
          0,
          11.6,
          1
        ]
      }
    },
    {
      "id": "road_trunk_primary",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary",
          "trunk"
        ]
      ],
      "layout": {
        "line-join": "bevel",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          102
        ],
        "line-blur": 0,
        "line-translate-anchor": "viewport",
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ]
      }
    },
    {
      "id": "road_motorway_link",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "==",
          "class",
          "motorway"
        ],
        [
          "==",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          102
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          11.7,
          0,
          12.2,
          1
        ]
      }
    },
    {
      "id": "road_motorway",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "==",
          "class",
          "motorway"
        ],
        [
          "!in",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          102
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5.7,
          0,
          6.2,
          1
        ]
      }
    },
    {
      "id": "road_trunk_primary_markings",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 16,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "class",
          "primary",
          "trunk",
          "motorway"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          16,
          1,
          16.8,
          1.5,
          17,
          2
        ],
        "line-blur": 0,
        "line-translate-anchor": "viewport",
        "line-opacity": 1,
        "line-dasharray": [
          "step",
          [
            "zoom"
          ],
          [
            "literal",
            [
              4,
              4
            ]
          ],
          17,
          [
            "literal",
            [
              5,
              5
            ]
          ],
          19,
          [
            "literal",
            [
              6,
              6
            ]
          ]
        ]
      }
    },
    {
      "id": "road_major_rail",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 8,
      "filter": [
        "all",
        [
          "==",
          "class",
          "rail"
        ],
        [
          "!in",
          "service",
          "siding",
          "yard",
          "spur"
        ],
        [
          "!=",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "line-width": [
          "interpolate",
          [
            "exponential",
            1.4
          ],
          [
            "zoom"
          ],
          14,
          0.4,
          15,
          0.75,
          20,
          2
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          7.699999999999999,
          0,
          8.2,
          1
        ],
        "line-color": "#A3AEB4"
      }
    },
    {
      "id": "tram_rails",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 15,
      "filter": [
        "all",
        [
          "!in",
          "brunnel",
          "bridge",
          "tunnel"
        ],
        [
          "in",
          "subclass",
          "tram",
          "light_rail"
        ],
        [
          "!in",
          "service",
          "yard"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-miter-limit": 0
      },
      "paint": {
        "line-color": "#b875dc",
        "line-width": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0.75,
          20,
          2
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          14.7,
          0,
          15.2,
          1
        ],
        "line-translate": [
          0,
          0
        ],
        "line-translate-anchor": "map",
        "line-gap-width": 0
      }
    },
    {
      "id": "water_name",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "waterway",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "==",
          "class",
          "river"
        ],
        [
          "!in",
          "brunnel",
          "tunnel"
        ]
      ],
      "layout": {
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-max-width": 5,
        "text-size": 12,
        "symbol-placement": "line",
        "symbol-spacing": 500,
        "visibility": "visible"
      },
      "paint": {
        "text-color": "#60B7E2",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1,
        "icon-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0,
          10.5,
          1
        ],
        "text-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0,
          10.5,
          1
        ]
      }
    },
    {
      "id": "bridge_area",
      "type": "fill",
      "metadata": {},
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 11,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "Polygon"
        ],
        [
          "==",
          "class",
          "bridge"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "fill-antialias": true,
        "fill-color": "#FDFEFD",
        "fill-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          11,
          0,
          11.5,
          1
        ]
      }
    },
    {
      "id": "bridge_major_rail",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 8,
      "filter": [
        "all",
        [
          "==",
          "class",
          "rail"
        ],
        [
          "!in",
          "service",
          "siding",
          "yard",
          "spur"
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#A3AEB4",
        "line-width": [
          "interpolate",
          [
            "exponential",
            1.4
          ],
          [
            "zoom"
          ],
          14,
          0.4,
          15,
          0.75,
          20,
          2
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          7.699999999999999,
          0,
          8.2,
          1
        ]
      }
    },
    {
      "id": "bridge_path_pedestrian_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 14,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "path",
          "pedestrian"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-join": "miter",
        "line-cap": "butt"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-dasharray": [
          1,
          0
        ],
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          16,
          4,
          19,
          14
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          14,
          0,
          14.5,
          1
        ]
      }
    },
    {
      "id": "bridge_path_pedestrian",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 14,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "path",
          "pedestrian"
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#FFFFFF",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          0,
          0,
          16,
          1,
          19,
          2
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          14,
          0,
          14.5,
          1
        ]
      }
    },
    {
      "id": "bridge_service_track_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 14,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "service",
          "track"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            1.2
          ],
          [
            "zoom"
          ],
          15,
          1,
          16,
          4,
          20,
          11
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          14,
          0,
          14.5,
          1
        ]
      }
    },
    {
      "id": "bridge_service_track",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 14,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "service",
          "track"
        ]
      ],
      "layout": {
        "line-join": "round"
      },
      "paint": {
        "line-color": "#FDFEFD",
        "line-width": [
          "interpolate",
          [
            "exponential",
            1.2
          ],
          [
            "zoom"
          ],
          15.5,
          0,
          16,
          2,
          20,
          7.5
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          14,
          0,
          14.5,
          1
        ]
      }
    },
    {
      "id": "bridge_service_track_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 15,
      "filter": [
        "all",
        [
          "in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "service_construction",
          "track_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          1,
          1,
          16,
          4,
          19,
          14
        ],
        "line-offset": 0,
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0,
          16,
          1
        ]
      }
    },
    {
      "id": "bridge_service_track_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 15,
      "filter": [
        "all",
        [
          "in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "service_construction",
          "track_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          1,
          0.75,
          16,
          3,
          19,
          13
        ],
        "line-offset": 0,
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0,
          16,
          1
        ]
      }
    },
    {
      "id": "bridge_street_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "minor"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12.7,
          0,
          13.2,
          1
        ],
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          10,
          1,
          19,
          54
        ]
      }
    },
    {
      "id": "bridge_street",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "minor"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#FDFEFD",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          10,
          0.75,
          19,
          53
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "bridge_link_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "class",
          "link"
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            1.2
          ],
          [
            "zoom"
          ],
          12,
          1,
          13,
          3,
          14,
          4,
          20,
          15
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "bridge_link",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "class",
          "link"
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "line-join": "round"
      },
      "paint": {
        "line-color": "#FDFEFD",
        "line-width": [
          "interpolate",
          [
            "exponential",
            1.2
          ],
          [
            "zoom"
          ],
          12.5,
          0,
          13,
          1.5,
          14,
          2.5,
          20,
          11.5
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "bridge_minor_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "minor_construction"
        ]
      ],
      "layout": {
        "line-cap": "butt",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          10,
          1,
          19,
          55
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "bridge_minor_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "minor_construction"
        ]
      ],
      "layout": {
        "line-cap": "butt",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          10,
          0.75,
          19,
          53
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          0,
          12.5,
          1
        ]
      }
    },
    {
      "id": "bridge_secondary_tertiary_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 8,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "secondary",
          "tertiary"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#DCE4E2",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          1,
          14,
          5,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          8,
          0,
          8.5,
          1
        ]
      }
    },
    {
      "id": "bridge_secondary_tertiary_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "in",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "secondary_construction",
          "tertiary_construction"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          4,
          19,
          107
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10.9,
          0,
          11.6,
          1
        ]
      }
    },
    {
      "id": "bridge_secondary_tertiary",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 8,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "secondary",
          "tertiary"
        ]
      ],
      "layout": {
        "line-join": "round"
      },
      "paint": {
        "line-color": "#FDFEFD",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          4,
          19,
          103
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          8,
          0,
          8.5,
          1
        ]
      }
    },
    {
      "id": "bridge_secondary_tertiary_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "secondary_construction",
          "tertiary_construction"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          105
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10.9,
          0,
          11.6,
          1
        ]
      }
    },
    {
      "id": "bridge_trunk_primary_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary",
          "trunk"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          4,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5,
          0,
          5.5,
          1
        ]
      }
    },
    {
      "id": "bridge_trunk_primary",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary",
          "trunk"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          102
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5,
          0,
          5.5,
          1
        ]
      }
    },
    {
      "id": "bridge_trunk_primary_markings",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 16,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary",
          "trunk"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          16,
          1,
          16.8,
          1.5,
          17,
          2
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5,
          0,
          5.5,
          1
        ],
        "line-dasharray": [
          "step",
          [
            "zoom"
          ],
          [
            "literal",
            [
              4,
              4
            ]
          ],
          17,
          [
            "literal",
            [
              5,
              5
            ]
          ],
          19,
          [
            "literal",
            [
              6,
              6
            ]
          ]
        ]
      }
    },
    {
      "id": "bridge_trunk_primary_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary_construction",
          "trunk_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          107
        ],
        "line-blur": 0,
        "line-translate-anchor": "viewport",
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ]
      }
    },
    {
      "id": "bridge_trunk_primary_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 5,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "primary_construction",
          "trunk_construction"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          105
        ],
        "line-blur": 0,
        "line-translate-anchor": "viewport",
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ]
      }
    },
    {
      "id": "bridge_motorway_construction_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "==",
          "class",
          "motorway_construction"
        ],
        [
          "!in",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          4,
          19,
          102
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5.7,
          0,
          6.2,
          1
        ]
      }
    },
    {
      "id": "bridge_motorway_construction",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "==",
          "class",
          "motorway_construction"
        ],
        [
          "!in",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          102
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          5.7,
          0,
          6.2,
          1
        ]
      }
    },
    {
      "id": "bridge_motorway_link_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "==",
          "class",
          "motorway"
        ],
        [
          "==",
          "ramp",
          1
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          4,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0,
          10.5,
          1
        ]
      }
    },
    {
      "id": "bridge_motorway_link",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "==",
          "class",
          "motorway"
        ],
        [
          "==",
          "ramp",
          1
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          102
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0,
          10.5,
          1
        ]
      }
    },
    {
      "id": "bridge_motorway_link_markings",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 16,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "motorway"
        ],
        [
          "==",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          16,
          1,
          16.8,
          1.5,
          17,
          2
        ],
        "line-blur": 0,
        "line-translate-anchor": "viewport",
        "line-opacity": 1,
        "line-dasharray": [
          "step",
          [
            "zoom"
          ],
          [
            "literal",
            [
              4,
              4
            ]
          ],
          17,
          [
            "literal",
            [
              5,
              5
            ]
          ],
          19,
          [
            "literal",
            [
              6,
              6
            ]
          ]
        ]
      }
    },
    {
      "id": "bridge_motorway_casing",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "==",
          "class",
          "motorway"
        ],
        [
          "!=",
          "ramp",
          1
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0.4,
          6,
          0.7,
          7,
          1,
          10,
          2,
          14,
          4,
          19,
          106
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ]
      }
    },
    {
      "id": "bridge_motorway",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 6,
      "filter": [
        "all",
        [
          "==",
          "class",
          "motorway"
        ],
        [
          "!=",
          "ramp",
          1
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          5,
          0,
          6,
          0.4,
          7,
          0,
          10,
          1,
          14,
          3,
          19,
          102
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          6,
          0,
          6.5,
          1
        ]
      }
    },
    {
      "id": "bridge_motorway_markings",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 16,
      "filter": [
        "all",
        [
          "==",
          "brunnel",
          "bridge"
        ],
        [
          "in",
          "class",
          "motorway"
        ],
        [
          "!=",
          "ramp",
          1
        ]
      ],
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#B8C9D6",
        "line-width": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          16,
          0.5,
          19,
          3
        ],
        "line-blur": 0,
        "line-translate-anchor": "viewport",
        "line-opacity": 1,
        "line-dasharray": [
          6,
          6
        ]
      }
    },
    {
      "id": "bridge_transit_rail",
      "type": "line",
      "source": "VTiles",
      "source-layer": "transportation",
      "minzoom": 15,
      "filter": [
        "all",
        [
          "==",
          "class",
          "transit"
        ],
        [
          "==",
          "brunnel",
          "bridge"
        ]
      ],
      "layout": {
        "visibility": "visible",
        "line-miter-limit": 0
      },
      "paint": {
        "line-color": "#A3AEB4",
        "line-width": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0.75,
          20,
          2
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          14.7,
          0,
          15.2,
          1
        ]
      }
    },
    {
      "id": "building",
      "type": "fill",
      "source": "VTiles",
      "source-layer": "building",
      "minzoom": 12,
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "fill-outline-color": "#D0DCD9",
        "fill-opacity": [
          "interpolate",
          [
            "exponential",
            2
          ],
          [
            "zoom"
          ],
          13,
          0,
          13.4,
          1
        ],
        "fill-antialias": true,
        "fill-color": "#D0DCD9",
        "fill-translate-anchor": "map"
      }
    },
    {
      "id": "satellite_google",
      "type": "raster",
      "source": "GoogleMapsRaster",
      "minzoom": 17.5,
      "layout": {
        "visibility": "none"
      },
      "paint": {
        "raster-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          17.5,
          0,
          18,
          1
        ]
      }
    },
    {
      "id": "pin-predict-route-layer",
      "type": "line",
      "source": "predict-routes",
      "layout": {
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#7A7D81",
        "line-width": 5,
        "line-dasharray": [
          2,
          1
        ]
      }
    },
    {
      "id": "pin-route-underlay-layer",
      "type": "line",
      "source": "pin-routes",
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#FFFFFF",
        "line-width": 8
      }
    },
    {
      "id": "pin-route-anim-underlay-layer",
      "type": "line",
      "source": "pin-route-anim",
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#FFFFFF",
        "line-width": 8
      }
    },
    {
      "id": "pin-route-layer",
      "type": "line",
      "source": "pin-routes",
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#004DA8",
        "line-width": 5,
        "line-opacity": 1,
        "line-blur": 0.3
      }
    },
    {
      "id": "pin-route-anim-layer",
      "type": "line",
      "source": "pin-route-anim",
      "layout": {
        "line-join": "round",
        "line-cap": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#004DA8",
        "line-width": 5,
        "line-opacity": 1,
        "line-blur": 0.3
      }
    },
    {
      "id": "building-3d",
      "type": "fill-extrusion",
      "source": "VTiles",
      "source-layer": "building",
      "minzoom": 14,
      "layout": {
        "visibility": "none"
      },
      "paint": {
        "fill-extrusion-color": "#D0DCD9",
        "fill-extrusion-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          15,
          0.6,
          16,
          0.6,
          17,
          0.6,
          17.5,
          0.6
        ],
        "fill-extrusion-height": [
          "get",
          "render_height"
        ],
        "fill-extrusion-base": [
          "get",
          "render_min_height"
        ],
        "fill-extrusion-translate-anchor": "map"
      }
    },
    {
      "id": "subway-casing",
      "type": "line",
      "source": "subway",
      "source-layer": "subway_line",
      "minzoom": 11,
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "visibility": "visible"
      },
      "paint": {
        "line-color": "#FFFFFF",
        "line-opacity": 0.9,
        "line-width": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          11,
          2,
          14,
          3,
          18,
          4
        ]
      }
    },
    {
      "id": "subway",
      "type": "line",
      "source": "subway",
      "source-layer": "subway_line",
      "minzoom": 8,
      "layout": {
        "line-cap": "round",
        "line-join": "round",
        "line-sort-key": [
          "match",
          [
            "get",
            "type"
          ],
          "subway",
          1,
          0
        ],
        "visibility": "visible"
      },
      "paint": {
        "line-color": [
          "coalesce",
          [
            "get",
            "colour"
          ],
          "#8a8a8a"
        ],
        "line-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          8,
          0,
          9,
          0.5
        ],
        "line-width": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          8,
          [
            "match",
            [
              "get",
              "type"
            ],
            "subway",
            0.8,
            0.6
          ],
          11,
          [
            "match",
            [
              "get",
              "type"
            ],
            "subway",
            0.4,
            1
          ],
          14,
          [
            "match",
            [
              "get",
              "type"
            ],
            "subway",
            1,
            2.2
          ],
          18,
          [
            "match",
            [
              "get",
              "type"
            ],
            "subway",
            2,
            4.5
          ]
        ]
      }
    },
    {
      "id": "water_name_lake_sea",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "water_name",
      "minzoom": 9,
      "maxzoom": 19,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "Point"
        ],
        [
          "in",
          "class",
          "lake",
          "sea",
          "ocean"
        ]
      ],
      "layout": {
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-max-width": 6,
        "symbol-placement": "point",
        "visibility": "visible",
        "text-size": 10
      },
      "paint": {
        "text-color": "#60B7E2",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1,
        "text-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          3,
          0,
          3.5,
          1
        ]
      }
    },
    {
      "id": "water_name_lake_line",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "water_name",
      "minzoom": 5,
      "maxzoom": 19,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "LineString"
        ],
        [
          "in",
          "class",
          "lake"
        ]
      ],
      "layout": {
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-max-width": 6,
        "symbol-placement": "line",
        "visibility": "visible",
        "text-size": 10
      },
      "paint": {
        "text-color": "#60B7E2",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1,
        "text-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          3,
          0,
          3.5,
          1
        ]
      }
    },
    {
      "id": "subway-station",
      "type": "circle",
      "source": "subway",
      "source-layer": "subway_station",
      "minzoom": 10,
      "layout": {
        "circle-sort-key": [
          "case",
          [
            "get",
            "transfer"
          ],
          1,
          0
        ],
        "visibility": "visible"
      },
      "paint": {
        "circle-radius": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          2.5,
          12,
          4,
          14,
          7,
          16,
          9,
          18,
          11
        ],
        "circle-color": "#FFFFFF",
        "circle-stroke-color": "#B0B7B7",
        "circle-stroke-width": 1
      }
    },
    {
      "id": "housenumber",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "housenumber",
      "minzoom": 13,
      "layout": {
        "text-field": "{housenumber}",
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": {
          "stops": [
            [
              15,
              6
            ],
            [
              16,
              10
            ]
          ]
        },
        "visibility": "visible",
        "text-allow-overlap": false,
        "symbol-z-order": "auto",
        "symbol-placement": "point",
        "symbol-avoid-edges": false,
        "text-keep-upright": false,
        "text-optional": false,
        "text-ignore-placement": false,
        "text-justify": "center",
        "text-anchor": "center"
      },
      "paint": {
        "text-opacity": {
          "stops": [
            [
              14,
              0
            ],
            [
              14.2,
              1
            ]
          ]
        },
        "text-color": "#4f4f4f",
        "icon-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          17,
          0,
          17.5,
          1
        ]
      }
    },
    {
      "id": "subway-station-label-main",
      "type": "symbol",
      "source": "subway",
      "source-layer": "subway_station",
      "minzoom": 12,
      "maxzoom": 13.5,
      "filter": [
        "==",
        [
          "get",
          "transfer"
        ],
        true
      ],
      "layout": {
        "text-field": [
          "case",
          [
            "==",
            [
              "get",
              "lines"
            ],
            ""
          ],
          [
            "coalesce",
            [
              "get",
              "name"
            ],
            [
              "get",
              "int_name"
            ]
          ],
          [
            "format",
            [
              "coalesce",
              [
                "get",
                "name"
              ],
              [
                "get",
                "int_name"
              ]
            ],
            {},
            "\n",
            {},
            [
              "get",
              "lines"
            ],
            {
              "font-scale": 0.85
            }
          ]
        ],
        "text-font": [
          "Google Sans SemiBold",
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          10,
          16,
          12
        ],
        "text-anchor": "top",
        "text-offset": [
          0,
          1.2
        ],
        "text-max-width": 8,
        "text-padding": 2,
        "symbol-sort-key": [
          "case",
          [
            "get",
            "transfer"
          ],
          0,
          1
        ],
        "visibility": "visible"
      },
      "paint": {
        "text-color": "#35454A",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.5
      }
    },
    {
      "id": "subway-station-label",
      "type": "symbol",
      "source": "subway",
      "source-layer": "subway_station",
      "minzoom": 13.5,
      "layout": {
        "text-field": [
          "case",
          [
            "==",
            [
              "get",
              "lines"
            ],
            ""
          ],
          [
            "coalesce",
            [
              "get",
              "name"
            ],
            [
              "get",
              "int_name"
            ]
          ],
          [
            "format",
            [
              "coalesce",
              [
                "get",
                "name"
              ],
              [
                "get",
                "int_name"
              ]
            ],
            {},
            "\n",
            {},
            [
              "get",
              "lines"
            ],
            {
              "font-scale": 0.85
            }
          ]
        ],
        "text-font": [
          "Google Sans SemiBold",
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          10,
          16,
          12
        ],
        "text-anchor": "top",
        "text-offset": [
          0,
          1.2
        ],
        "text-max-width": 8,
        "text-padding": 2,
        "symbol-sort-key": [
          "case",
          [
            "get",
            "transfer"
          ],
          0,
          1
        ],
        "visibility": "visible"
      },
      "paint": {
        "text-color": "#35454A",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.5
      }
    },
    {
      "id": "place_label",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "place",
      "minzoom": 3,
      "filter": [
        "all",
        [
          "==",
          "$type",
          "Point"
        ],
        [
          "in",
          "class",
          "city",
          "town",
          "village",
          "suburb"
        ]
      ],
      "layout": {
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-max-width": [
          "match",
          [
            "get",
            "class"
          ],
          "city",
          10,
          8
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          3,
          12,
          7,
          [
            "match",
            [
              "get",
              "class"
            ],
            "city",
            15.2,
            12
          ],
          8,
          [
            "match",
            [
              "get",
              "class"
            ],
            "city",
            16,
            "town",
            12.7,
            12
          ],
          10,
          [
            "match",
            [
              "get",
              "class"
            ],
            "town",
            14.7,
            "village",
            12,
            "suburb",
            12,
            16
          ],
          11,
          [
            "match",
            [
              "get",
              "class"
            ],
            "village",
            13.3,
            "suburb",
            12,
            16
          ],
          13,
          [
            "match",
            [
              "get",
              "class"
            ],
            "village",
            14.5,
            "suburb",
            13,
            16
          ],
          15,
          [
            "match",
            [
              "get",
              "class"
            ],
            "village",
            15,
            "suburb",
            14,
            16
          ]
        ],
        "text-anchor": "center",
        "visibility": "visible",
        "symbol-sort-key": [
          "match",
          [
            "get",
            "class"
          ],
          "city",
          1,
          "town",
          2,
          "village",
          3,
          "suburb",
          4,
          5
        ]
      },
      "paint": {
        "text-color": "#35454A",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": [
          "match",
          [
            "get",
            "class"
          ],
          "city",
          2,
          1.2
        ],
        "text-halo-blur": 0,
        "text-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          3,
          0,
          3.5,
          [
            "match",
            [
              "get",
              "class"
            ],
            "city",
            1,
            0
          ],
          5,
          [
            "match",
            [
              "get",
              "class"
            ],
            "city",
            1,
            0
          ],
          5.5,
          [
            "match",
            [
              "get",
              "class"
            ],
            "village",
            0,
            "suburb",
            0,
            1
          ],
          8,
          [
            "match",
            [
              "get",
              "class"
            ],
            "village",
            0,
            "suburb",
            0,
            1
          ],
          8.5,
          [
            "match",
            [
              "get",
              "class"
            ],
            "suburb",
            0,
            1
          ],
          11,
          [
            "match",
            [
              "get",
              "class"
            ],
            "suburb",
            0,
            1
          ],
          11.5,
          1
        ]
      }
    },
    {
      "id": "aerodrome_label",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "aerodrome_label",
      "minzoom": 10,
      "layout": {
        "visibility": "visible",
        "text-font": [
          "Noto Sans Regular"
        ],
        "icon-image": "airport"
      },
      "paint": {
        "icon-color": "#08c5dd",
        "icon-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0,
          10.5,
          1
        ],
        "text-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0,
          10.5,
          1
        ]
      }
    },
    {
      "id": "poi_landmarks_tier1",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 10.5,
      "maxzoom": 13.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "attraction",
              "museum",
              "monument",
              "castle",
              "memorial",
              "art_gallery",
              "theatre",
              "cinema",
              "stadium"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            2
          ],
          2
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "museum"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 8,
        "icon-padding": 8,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          2
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#168B77",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#168B77"
      }
    },
    {
      "id": "poi_landmarks_tier2",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 13.5,
      "maxzoom": 15.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "attraction",
              "museum",
              "monument",
              "castle",
              "memorial",
              "art_gallery",
              "theatre",
              "cinema",
              "stadium"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            2
          ],
          8
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "museum"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 5,
        "icon-padding": 5,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          2
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#168B77",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#168B77"
      }
    },
    {
      "id": "poi_landmarks_tier3",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 15.5,
      "maxzoom": 24,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "attraction",
              "museum",
              "monument",
              "castle",
              "memorial",
              "art_gallery",
              "theatre",
              "cinema",
              "stadium"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            2
          ],
          100
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "museum"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 2,
        "icon-padding": 2,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          2
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#168B77",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#168B77"
      }
    },
    {
      "id": "poi_parks_tier1",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 10.5,
      "maxzoom": 13.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "park",
              "nature_reserve",
              "national_park",
              "garden",
              "zoo",
              "viewpoint",
              "picnic_site"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            2
          ],
          2
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "park"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 8,
        "icon-padding": 8,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          2
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#248452",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#248452"
      }
    },
    {
      "id": "poi_parks_tier2",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 13.5,
      "maxzoom": 15.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "park",
              "nature_reserve",
              "national_park",
              "garden",
              "zoo",
              "viewpoint",
              "picnic_site"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            2
          ],
          8
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "park"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 5,
        "icon-padding": 5,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          2
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#248452",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#248452"
      }
    },
    {
      "id": "poi_parks_tier3",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 15.5,
      "maxzoom": 24,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "park",
              "nature_reserve",
              "national_park",
              "garden",
              "zoo",
              "viewpoint",
              "picnic_site"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            2
          ],
          100
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "park"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 2,
        "icon-padding": 2,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          2
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#248452",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#248452"
      }
    },
    {
      "id": "poi_transport_tier1",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 11.5,
      "maxzoom": 13.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "railway",
              "rail",
              "airport",
              "bus",
              "aerialway",
              "ferry_terminal",
              "fuel",
              "parking"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          3
        ],
        [
          "!",
          [
            "in",
            [
              "coalesce",
              [
                "get",
                "subclass"
              ],
              ""
            ],
            [
              "literal",
              [
                "subway",
                "subway_entrance"
              ]
            ]
          ]
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": true,
        "icon-optional": false,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "subway",
              "rail-metro",
              "tram_stop",
              "rail-light",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "atm",
                "bank"
              ],
              "bank",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "interior_decoration",
                "doityourself"
              ],
              "paint",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "telecommunication",
              "mobile-phone",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "pet",
              "veterinary",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "jewelry",
              "jewelry-store",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "shoes",
              "shoe",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "clothes"
              ],
              "clothing-store",
              [
                "get",
                "class"
              ]
            ]
          ],
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            [
              "get",
              "class"
            ]
          ],
          [
            "image",
            "marker"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 8,
        "icon-padding": 8,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#C161F5",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#C161F5"
      }
    },
    {
      "id": "poi_transport_tier2",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 13.5,
      "maxzoom": 15.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "railway",
              "rail",
              "airport",
              "bus",
              "aerialway",
              "ferry_terminal",
              "fuel",
              "parking"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          8
        ],
        [
          "!",
          [
            "in",
            [
              "coalesce",
              [
                "get",
                "subclass"
              ],
              ""
            ],
            [
              "literal",
              [
                "subway",
                "subway_entrance"
              ]
            ]
          ]
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": true,
        "icon-optional": false,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "subway",
              "rail-metro",
              "tram_stop",
              "rail-light",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "atm",
                "bank"
              ],
              "bank",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "interior_decoration",
                "doityourself"
              ],
              "paint",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "telecommunication",
              "mobile-phone",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "pet",
              "veterinary",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "jewelry",
              "jewelry-store",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "shoes",
              "shoe",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "clothes"
              ],
              "clothing-store",
              [
                "get",
                "class"
              ]
            ]
          ],
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            [
              "get",
              "class"
            ]
          ],
          [
            "image",
            "marker"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 5,
        "icon-padding": 5,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#C161F5",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#C161F5"
      }
    },
    {
      "id": "poi_transport_tier3",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 15.5,
      "maxzoom": 24,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "railway",
              "rail",
              "airport",
              "bus",
              "aerialway",
              "ferry_terminal",
              "fuel",
              "parking"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          100
        ],
        [
          "!",
          [
            "in",
            [
              "coalesce",
              [
                "get",
                "subclass"
              ],
              ""
            ],
            [
              "literal",
              [
                "subway",
                "subway_entrance"
              ]
            ]
          ]
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": true,
        "icon-optional": false,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "subway",
              "rail-metro",
              "tram_stop",
              "rail-light",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "atm",
                "bank"
              ],
              "bank",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "interior_decoration",
                "doityourself"
              ],
              "paint",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "telecommunication",
              "mobile-phone",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "pet",
              "veterinary",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "jewelry",
              "jewelry-store",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              "shoes",
              "shoe",
              [
                "get",
                "subclass"
              ]
            ]
          ],
          [
            "image",
            [
              "match",
              [
                "get",
                "subclass"
              ],
              [
                "clothes"
              ],
              "clothing-store",
              [
                "get",
                "class"
              ]
            ]
          ],
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            [
              "get",
              "class"
            ]
          ],
          [
            "image",
            "marker"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 2,
        "icon-padding": 2,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#C161F5",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#C161F5"
      }
    },
    {
      "id": "poi_health_tier1",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 12.5,
      "maxzoom": 13.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "hospital",
              "clinic",
              "doctors",
              "dentist",
              "pharmacy",
              "veterinary"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          3
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "hospital"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 8,
        "icon-padding": 8,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": [
          "case",
          [
            "any",
            [
              "==",
              [
                "get",
                "class"
              ],
              "hospital"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "hospital"
            ]
          ],
          "#D75D66",
          "#D75D66"
        ],
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": [
          "case",
          [
            "any",
            [
              "==",
              [
                "get",
                "class"
              ],
              "hospital"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "hospital"
            ]
          ],
          "#D75D66",
          "#D75D66"
        ]
      }
    },
    {
      "id": "poi_health_tier2",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 13.5,
      "maxzoom": 15.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "hospital",
              "clinic",
              "doctors",
              "dentist",
              "pharmacy",
              "veterinary"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          8
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "hospital"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 5,
        "icon-padding": 5,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": [
          "case",
          [
            "any",
            [
              "==",
              [
                "get",
                "class"
              ],
              "hospital"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "hospital"
            ]
          ],
          "#D75D66",
          "#D75D66"
        ],
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": [
          "case",
          [
            "any",
            [
              "==",
              [
                "get",
                "class"
              ],
              "hospital"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "hospital"
            ]
          ],
          "#D75D66",
          "#D75D66"
        ]
      }
    },
    {
      "id": "poi_health_tier3",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 15.5,
      "maxzoom": 24,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "hospital",
              "clinic",
              "doctors",
              "dentist",
              "pharmacy",
              "veterinary"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          100
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "hospital"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 2,
        "icon-padding": 2,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": [
          "case",
          [
            "any",
            [
              "==",
              [
                "get",
                "class"
              ],
              "hospital"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "hospital"
            ]
          ],
          "#D75D66",
          "#D75D66"
        ],
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": [
          "case",
          [
            "any",
            [
              "==",
              [
                "get",
                "class"
              ],
              "hospital"
            ],
            [
              "==",
              [
                "get",
                "subclass"
              ],
              "hospital"
            ]
          ],
          "#D75D66",
          "#D75D66"
        ]
      }
    },
    {
      "id": "poi_education_civic_tier1",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 12.5,
      "maxzoom": 13.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "college",
              "school",
              "university",
              "library",
              "police",
              "post",
              "town_hall",
              "government"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          3
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "school"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 8,
        "icon-padding": 8,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": [
          "case",
          [
            "any",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ],
            [
              "in",
              [
                "get",
                "subclass"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ]
          ],
          "#347CBF",
          "#7956AC"
        ],
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": [
          "case",
          [
            "any",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ],
            [
              "in",
              [
                "get",
                "subclass"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ]
          ],
          "#347CBF",
          "#7956AC"
        ]
      }
    },
    {
      "id": "poi_education_civic_tier2",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 13.5,
      "maxzoom": 15.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "college",
              "school",
              "university",
              "library",
              "police",
              "post",
              "town_hall",
              "government"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          8
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "school"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 5,
        "icon-padding": 5,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": [
          "case",
          [
            "any",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ],
            [
              "in",
              [
                "get",
                "subclass"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ]
          ],
          "#026BE8",
          "#026BE8"
        ],
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": [
          "case",
          [
            "any",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ],
            [
              "in",
              [
                "get",
                "subclass"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ]
          ],
          "#026BE8",
          "#026BE8"
        ]
      }
    },
    {
      "id": "poi_education_civic_tier3",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 15.5,
      "maxzoom": 24,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "college",
              "school",
              "university",
              "library",
              "police",
              "post",
              "town_hall",
              "government"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          100
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "school"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 2,
        "icon-padding": 2,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": [
          "case",
          [
            "any",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ],
            [
              "in",
              [
                "get",
                "subclass"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ]
          ],
          "#026BE8",
          "#026BE8"
        ],
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": [
          "case",
          [
            "any",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ],
            [
              "in",
              [
                "get",
                "subclass"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ]
          ],
          "#026BE8",
          "#026BE8"
        ]
      }
    },
    {
      "id": "poi_shopping_tier1",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 13,
      "maxzoom": 13.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "grocery",
              "supermarket",
              "shop",
              "mall",
              "marketplace",
              "convenience"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          4
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "shop"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 8,
        "icon-padding": 8,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#138EAE",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#138EAE"
      }
    },
    {
      "id": "poi_shopping_tier2",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 13.5,
      "maxzoom": 15.5,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "grocery",
              "supermarket",
              "shop",
              "mall",
              "marketplace",
              "convenience"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          8
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "shop"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 5,
        "icon-padding": 5,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#138EAE",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#138EAE"
      }
    },
    {
      "id": "poi_shopping_tier3",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 15.5,
      "maxzoom": 24,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "grocery",
              "supermarket",
              "shop",
              "mall",
              "marketplace",
              "convenience"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          100
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "shop"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 2,
        "icon-padding": 2,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#138EAE",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#138EAE"
      }
    },
    {
      "id": "poi_food_tier3",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 15.5,
      "maxzoom": 24,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "cafe",
              "restaurant",
              "fast_food",
              "bar",
              "pub",
              "ice_cream",
              "bakery"
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          100
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "restaurant"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 2,
        "icon-padding": 2,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": "#D78030",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": "#D78030"
      }
    },
    {
      "id": "poi_other_tier3",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 15.5,
      "maxzoom": 24,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "!",
          [
            "in",
            [
              "get",
              "class"
            ],
            [
              "literal",
              [
                "attraction",
                "museum",
                "monument",
                "castle",
                "memorial",
                "art_gallery",
                "theatre",
                "cinema",
                "stadium",
                "park",
                "nature_reserve",
                "national_park",
                "garden",
                "zoo",
                "viewpoint",
                "picnic_site",
                "railway",
                "rail",
                "airport",
                "bus",
                "aerialway",
                "ferry_terminal",
                "fuel",
                "parking",
                "hospital",
                "clinic",
                "doctors",
                "dentist",
                "pharmacy",
                "veterinary",
                "college",
                "school",
                "university",
                "library",
                "police",
                "post",
                "town_hall",
                "government",
                "grocery",
                "supermarket",
                "shop",
                "mall",
                "marketplace",
                "convenience",
                "cafe",
                "restaurant",
                "fast_food",
                "bar",
                "pub",
                "ice_cream",
                "bakery"
              ]
            ]
          ]
        ],
        [
          "has",
          "name"
        ],
        [
          "<=",
          [
            "coalesce",
            [
              "to-number",
              [
                "get",
                "rank"
              ]
            ],
            10
          ],
          100
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          13,
          11,
          16,
          12,
          18,
          13
        ],
        "text-max-width": 11,
        "text-anchor": "top",
        "text-offset": [
          0,
          0.75
        ],
        "text-optional": false,
        "icon-optional": true,
        "icon-image": [
          "coalesce",
          [
            "image",
            [
              "get",
              "subclass"
            ]
          ],
          [
            "image",
            "marker"
          ]
        ],
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.75,
          16,
          1
        ],
        "text-padding": 2,
        "icon-padding": 2,
        "symbol-sort-key": [
          "coalesce",
          [
            "to-number",
            [
              "get",
              "rank"
            ]
          ],
          10
        ],
        "text-allow-overlap": false,
        "icon-allow-overlap": false
      },
      "paint": {
        "text-color": [
          "case",
          [
            "any",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ],
            [
              "in",
              [
                "get",
                "subclass"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ]
          ],
          "#347CBF",
          "#697783"
        ],
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.4,
        "icon-color": [
          "case",
          [
            "any",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ],
            [
              "in",
              [
                "get",
                "subclass"
              ],
              [
                "literal",
                [
                  "school",
                  "kindergarten",
                  "nursery",
                  "preschool",
                  "childcare"
                ]
              ]
            ]
          ],
          "#347CBF",
          "#697783"
        ]
      }
    },
    {
      "id": "poi_park_polygon_park",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "park",
      "minzoom": 11,
      "maxzoom": 16,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Polygon"
        ],
        [
          "has",
          "name"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "park",
              "national_park",
              "nature_reserve",
              "protected_area",
              "garden",
              "recreation_ground"
            ]
          ]
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          11,
          11,
          15,
          13
        ],
        "text-padding": 8,
        "text-max-width": 12,
        "text-allow-overlap": false
      },
      "paint": {
        "text-color": "#248452",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.6
      }
    },
    {
      "id": "poi_park_polygon_landuse",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "landuse",
      "minzoom": 11,
      "maxzoom": 16,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Polygon"
        ],
        [
          "has",
          "name"
        ],
        [
          "in",
          [
            "get",
            "class"
          ],
          [
            "literal",
            [
              "park",
              "national_park",
              "nature_reserve",
              "protected_area",
              "garden",
              "recreation_ground"
            ]
          ]
        ]
      ],
      "layout": {
        "visibility": "visible",
        "symbol-placement": "point",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          11,
          11,
          15,
          13
        ],
        "text-padding": 8,
        "text-max-width": 12,
        "text-allow-overlap": false
      },
      "paint": {
        "text-color": "#248452",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.6
      }
    },
    {
      "id": "road_label",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "transportation_name",
      "minzoom": 10,
      "filter": [
        "all",
        [
          "!",
          [
            "in",
            [
              "get",
              "class"
            ],
            [
              "literal",
              [
                "path",
                "track",
                "raceway",
                "busway",
                "bus_guideway",
                "motorway_construction",
                "trunk_construction",
                "primary_construction",
                "secondary_construction",
                "tertiary_construction",
                "minor_construction",
                "service_construction",
                "path_construction"
              ]
            ]
          ]
        ],
        [
          "any",
          [
            ">=",
            [
              "zoom"
            ],
            14.5
          ],
          [
            "!",
            [
              "in",
              [
                "get",
                "class"
              ],
              [
                "literal",
                [
                  "minor",
                  "service",
                  "residential",
                  "living_street",
                  "unclassified"
                ]
              ]
            ]
          ]
        ]
      ],
      "layout": {
        "symbol-placement": "line",
        "text-anchor": "center",
        "text-field": [
          "coalesce",
          [
            "get",
            "name:nonlatin"
          ],
          [
            "get",
            "name:latin"
          ],
          [
            "get",
            "name"
          ]
        ],
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          10,
          12,
          11,
          14,
          12,
          16,
          12.5,
          18,
          13
        ],
        "visibility": "visible",
        "icon-rotation-alignment": "auto",
        "symbol-z-order": "auto",
        "text-ignore-placement": false,
        "text-pitch-alignment": "viewport",
        "text-rotation-alignment": "auto",
        "text-keep-upright": true,
        "text-optional": false,
        "icon-allow-overlap": false,
        "icon-ignore-placement": false,
        "icon-optional": false,
        "text-justify": "auto",
        "symbol-spacing": 175,
        "icon-pitch-alignment": "auto",
        "symbol-avoid-edges": false,
        "text-padding": 2,
        "text-max-angle": 35,
        "text-allow-overlap": false
      },
      "paint": {
        "text-color": [
          "match",
          [
            "get",
            "class"
          ],
          "ferry",
          "#0B82B5",
          "#4f4f4f"
        ],
        "text-halo-blur": 0.5,
        "text-halo-width": 1,
        "text-halo-color": "#ffffff",
        "icon-translate-anchor": "map",
        "icon-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0,
          10.5,
          1
        ],
        "text-opacity": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0,
          10.5,
          1
        ]
      }
    },
    {
      "id": "poi-subway-entrance",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 16,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "==",
          [
            "get",
            "subclass"
          ],
          "subway_entrance"
        ]
      ],
      "layout": {
        "icon-image": "circle",
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.198,
          12,
          0.317,
          14,
          0.556,
          16,
          0.714,
          18,
          0.873
        ],
        "icon-allow-overlap": true,
        "icon-ignore-placement": true,
        "text-field": "⬇",
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          1.75,
          12,
          2.8,
          14,
          4.9,
          16,
          6.3,
          18,
          7.7
        ],
        "text-offset": [
          0,
          -0.08
        ],
        "text-padding": 0,
        "text-allow-overlap": false,
        "text-ignore-placement": false,
        "icon-optional": false,
        "text-optional": false,
        "visibility": "visible"
      },
      "paint": {
        "icon-color": "#FFFFFF",
        "text-color": "#000000",
        "icon-halo-color": "#B0B7B7",
        "icon-halo-width": 1,
        "icon-halo-blur": 0,
        "text-opacity": 0.4
      }
    },
    {
      "id": "subway-entrance",
      "type": "symbol",
      "source": "subway",
      "source-layer": "subway_entrance",
      "minzoom": 16,
      "layout": {
        "icon-image": "circle",
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.198,
          12,
          0.317,
          14,
          0.556,
          16,
          0.714,
          18,
          0.873
        ],
        "icon-allow-overlap": true,
        "icon-ignore-placement": true,
        "text-field": "⬇",
        "text-font": [
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          1.75,
          12,
          2.8,
          14,
          4.9,
          16,
          6.3,
          18,
          7.7
        ],
        "text-offset": [
          0,
          -0.08
        ],
        "text-padding": 0,
        "text-allow-overlap": false,
        "text-ignore-placement": false,
        "icon-optional": false,
        "text-optional": false,
        "visibility": "visible"
      },
      "paint": {
        "icon-color": "#FFFFFF",
        "text-color": "#000000",
        "icon-halo-color": "#B0B7B7",
        "icon-halo-width": 1,
        "icon-halo-blur": 0,
        "text-opacity": 0.4
      }
    },
    {
      "id": "poi-subway-station-label",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "==",
          [
            "get",
            "class"
          ],
          "railway"
        ],
        [
          "==",
          [
            "get",
            "subclass"
          ],
          "subway"
        ]
      ],
      "layout": {
        "icon-image": "circle",
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.397,
          12,
          0.635,
          14,
          1.111,
          16,
          1.429,
          18,
          1.746
        ],
        "icon-padding": 0,
        "icon-allow-overlap": false,
        "icon-ignore-placement": false,
        "text-field": [
          "step",
          [
            "zoom"
          ],
          "",
          13.5,
          [
            "coalesce",
            [
              "get",
              "name:nonlatin"
            ],
            [
              "get",
              "name:latin"
            ],
            [
              "get",
              "name"
            ]
          ]
        ],
        "text-font": [
          "Google Sans SemiBold",
          "Noto Sans Regular"
        ],
        "text-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          12,
          10,
          16,
          12
        ],
        "text-anchor": "top",
        "text-offset": [
          0,
          1.2
        ],
        "text-max-width": 8,
        "text-padding": 2,
        "text-optional": true,
        "visibility": "visible"
      },
      "paint": {
        "icon-opacity": 0,
        "text-color": "#35454A",
        "text-halo-color": "#FFFFFF",
        "text-halo-width": 1.5,
        "text-halo-blur": 0.5
      }
    },
    {
      "id": "poi-subway-station",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "==",
          [
            "get",
            "class"
          ],
          "railway"
        ],
        [
          "==",
          [
            "get",
            "subclass"
          ],
          "subway"
        ]
      ],
      "layout": {
        "icon-image": "circle",
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.397,
          12,
          0.635,
          14,
          1.111,
          16,
          1.429,
          18,
          1.746
        ],
        "icon-padding": 0,
        "icon-allow-overlap": false,
        "icon-ignore-placement": true,
        "visibility": "visible"
      },
      "paint": {
        "icon-color": "#FFFFFF",
        "icon-halo-color": "#B0B7B7",
        "icon-halo-width": 1,
        "icon-halo-blur": 0
      }
    },
    {
      "id": "poi-subway-station-icon",
      "type": "symbol",
      "source": "VTiles",
      "source-layer": "poi",
      "minzoom": 12,
      "filter": [
        "all",
        [
          "==",
          [
            "geometry-type"
          ],
          "Point"
        ],
        [
          "==",
          [
            "get",
            "class"
          ],
          "railway"
        ],
        [
          "==",
          [
            "get",
            "subclass"
          ],
          "subway"
        ]
      ],
      "layout": {
        "icon-image": "rail-metro",
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.2,
          12,
          0.32,
          14,
          0.56,
          16,
          0.72,
          18,
          0.88
        ],
        "icon-padding": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          9,
          2.067,
          11,
          3.307,
          13,
          5.787,
          15,
          7.44,
          17,
          9.094
        ],
        "icon-allow-overlap": false,
        "icon-ignore-placement": true,
        "visibility": "visible"
      },
      "paint": {
        "icon-color": "#000000"
      }
    },
    {
      "id": "subway-station-icon",
      "type": "symbol",
      "source": "subway",
      "source-layer": "subway_station",
      "minzoom": 10,
      "layout": {
        "icon-image": "rail-metro",
        "icon-size": [
          "interpolate",
          [
            "linear"
          ],
          [
            "zoom"
          ],
          10,
          0.2,
          12,
          0.32,
          14,
          0.56,
          16,
          0.72,
          18,
          0.88
        ],
        "icon-padding": 2,
        "icon-allow-overlap": true,
        "icon-ignore-placement": false,
        "symbol-sort-key": [
          "case",
          [
            "get",
            "transfer"
          ],
          0,
          1
        ],
        "visibility": "visible"
      },
      "paint": {
        "icon-color": "#000000"
      }
    },
    {
      "id": "safe-zone-layer-circle-fill",
      "type": "fill",
      "source": "safe-zones",
      "minzoom": 14,
      "paint": {
        "fill-color": [
          "get",
          "color"
        ],
        "fill-opacity": 0.15
      }
    },
    {
      "id": "safe-zone-layer-circle-border",
      "type": "line",
      "source": "safe-zones",
      "minzoom": 14,
      "layout": {
        "visibility": "visible",
        "line-join": "round",
        "line-cap": "round"
      },
      "paint": {
        "line-color": [
          "get",
          "color"
        ],
        "line-width": 0
      }
    },
    {
      "id": "pin-layer",
      "type": "symbol",
      "source": "pins",
      "filter": [
        "!",
        [
          "has",
          "point_count"
        ]
      ],
      "layout": {
        "text-font": [
          "Noto Sans Regular"
        ],
        "icon-image": [
          "get",
          "dotIcon"
        ],
        "icon-size": 0.5,
        "icon-allow-overlap": true
      },
      "paint": {
        "icon-color": "#666666"
      }
    },
    {
      "id": "minor-pin-layer",
      "type": "symbol",
      "source": "minor-pins",
      "minzoom": 14,
      "filter": [
        "!",
        [
          "has",
          "point_count"
        ]
      ],
      "layout": {
        "icon-image": [
          "get",
          "iconImage"
        ],
        "icon-size": 0.5,
        "icon-allow-overlap": true
      },
      "paint": {
        "icon-color": "#666666"
      }
    },
    {
      "id": "pin-predict-status-layer",
      "type": "symbol",
      "source": "predict-statuses",
      "minzoom": 12,
      "layout": {
        "icon-image": [
          "get",
          "labelIcon"
        ],
        "icon-size": 0.9,
        "icon-offset": [
          0,
          -95
        ],
        "icon-allow-overlap": true
      },
      "paint": {
        "icon-color": "#666666"
      }
    },
    {
      "id": "pin-layer-bg-pin",
      "type": "symbol",
      "source": "pins",
      "filter": [
        "!",
        [
          "has",
          "point_count"
        ]
      ],
      "layout": {
        "icon-image": [
          "get",
          "bgIcon"
        ],
        "icon-offset": [
          0,
          -95
        ],
        "icon-allow-overlap": true,
        "icon-size": 0.5
      },
      "paint": {
        "icon-color": "#666666"
      }
    },
    {
      "id": "pin-layer-label-pin",
      "type": "symbol",
      "source": "pins",
      "filter": [
        "!",
        [
          "has",
          "point_count"
        ]
      ],
      "layout": {
        "icon-image": [
          "get",
          "labelIcon"
        ],
        "icon-size": 0.9,
        "icon-offset": [
          0,
          -98
        ],
        "icon-allow-overlap": true
      },
      "paint": {
        "icon-color": "#666666"
      }
    },
    {
      "id": "cluster-pins-layer",
      "type": "symbol",
      "source": "clusters",
      "layout": {
        "icon-image": [
          "get",
          "img"
        ],
        "icon-size": [
          "get",
          "size"
        ],
        "icon-offset": [
          "get",
          "offset"
        ],
        "icon-allow-overlap": true
      },
      "paint": {
        "icon-color": "#666666"
      }
    },
    {
      "id": "cluster-plus-layer",
      "type": "symbol",
      "source": "clusters",
      "filter": [
        "==",
        [
          "get",
          "is_collapsed"
        ],
        true
      ],
      "layout": {
        "text-field": [
          "get",
          "text"
        ],
        "text-offset": [
          "get",
          "text_offset"
        ],
        "text-font": [
          "Noto Sans Bold"
        ],
        "text-size": 16,
        "text-anchor": "center",
        "text-allow-overlap": true
      },
      "paint": {
        "text-color": "#0085FF"
      }
    },
    {
      "id": "cluster-layer-count",
      "type": "symbol",
      "source": "clusters",
      "layout": {
        "text-field": [
          "get",
          "point_count"
        ],
        "text-size": 0,
        "text-font": [
          "Noto Sans Regular"
        ]
      },
      "paint": {
        "text-color": "#ffffff"
      }
    }
  ],
  "id": "f2bd5fj",
  "_variantName": "VOVA_1",
  "owner": "Findmykids"
};
