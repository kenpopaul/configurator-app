import { useState, useEffect } from "react";
import { Moon, Sun, Download } from "lucide-react";
import { ChairCanvas } from "./ChairCanvas";
import {
  WOOD_TYPES,
  METAL_FINISHES,
  FABRIC_MATERIALS,
  FABRIC_COLORS,
  BASE_PRICE,
} from "./data/configuratorData";
import "./index.css";

interface ConfigState {
  wood: string;
  metal: string;
  fabric: string;
  color: string;
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [config, setConfig] = useState<ConfigState>({
    wood: "oak",
    metal: "chrome",
    fabric: "leather",
    color: "navy",
  });

  useEffect(() => {
    const isDark =
      localStorage.getItem("darkMode") === "true" ||
      (!localStorage.getItem("darkMode") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", String(newMode));
    if (newMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const calculatePrice = () => {
    const wood = WOOD_TYPES.find((w) => w.id === config.wood);
    const metal = METAL_FINISHES.find((m) => m.id === config.metal);
    const fabric = FABRIC_MATERIALS.find((f) => f.id === config.fabric);

    return (
      BASE_PRICE +
      (wood?.price || 0) +
      (metal?.price || 0) +
      (fabric?.price || 0)
    );
  };

  const exportConfig = () => {
    const configData = {
      ...config,
      price: calculatePrice(),
      timestamp: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(configData, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);

    const exportFileDefaultName = `chair-config-${Date.now()}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const selectedWood = WOOD_TYPES.find((w) => w.id === config.wood);
  const selectedMetal = METAL_FINISHES.find((m) => m.id === config.metal);
  const selectedFabric = FABRIC_MATERIALS.find((f) => f.id === config.fabric);
  const selectedColor = FABRIC_COLORS.find((c) => c.id === config.color);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              3D Chair Configurator
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Customize your perfect chair
            </p>
          </div>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            ) : (
              <Moon className="h-5 w-5 text-gray-700" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 3D Preview */}
          <div className="lg:col-span-2">
            <div className="h-[600px] rounded-xl overflow-hidden shadow-2xl">
              <ChairCanvas
                woodColor={selectedWood?.color || "#DEB887"}
                metalColor={selectedMetal?.color || "#C0C0C0"}
                fabricColor={selectedColor?.hex || "#001f3f"}
              />
            </div>
            <div className="mt-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                💡 <strong>Tip:</strong> Click and drag to rotate • Scroll to
                zoom • Right-click to pan
              </p>
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="space-y-6">
            {/* Wood Type */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Wood Type
              </h3>
              <div className="space-y-3">
                {WOOD_TYPES.map((wood) => (
                  <button
                    key={wood.id}
                    onClick={() => setConfig({ ...config, wood: wood.id })}
                    className={`w-full p-4 rounded-lg border-2 transition flex items-center justify-between ${
                      config.wood === wood.id
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600"
                        style={{ backgroundColor: wood.color }}
                      />
                      <span className="font-medium text-gray-900 dark:text-white">
                        {wood.name}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {wood.price > 0 ? `+$${wood.price}` : "Base"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Metal Finish */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Metal Finish
              </h3>
              <div className="space-y-3">
                {METAL_FINISHES.map((metal) => (
                  <button
                    key={metal.id}
                    onClick={() => setConfig({ ...config, metal: metal.id })}
                    className={`w-full p-4 rounded-lg border-2 transition flex items-center justify-between ${
                      config.metal === metal.id
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600"
                        style={{ backgroundColor: metal.color }}
                      />
                      <span className="font-medium text-gray-900 dark:text-white">
                        {metal.name}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {metal.price > 0 ? `+$${metal.price}` : "Base"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Fabric Material */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Fabric Material
              </h3>
              <div className="space-y-3">
                {FABRIC_MATERIALS.map((fabric) => (
                  <button
                    key={fabric.id}
                    onClick={() => setConfig({ ...config, fabric: fabric.id })}
                    className={`w-full p-4 rounded-lg border-2 transition flex items-center justify-between ${
                      config.fabric === fabric.id
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                    }`}
                  >
                    <span className="font-medium text-gray-900 dark:text-white capitalize">
                      {fabric.name}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      +${fabric.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Fabric Color */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Fabric Color
              </h3>
              <div className="grid grid-cols-5 gap-3">
                {FABRIC_COLORS.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setConfig({ ...config, color: color.id })}
                    className={`aspect-square rounded-lg border-2 transition ${
                      config.color === color.id
                        ? "border-blue-500 scale-110 shadow-lg"
                        : "border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-700"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Price & Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-2 border-blue-500">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  Total Price
                </span>
                <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  ${calculatePrice()}
                </span>
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1 mb-4">
                <div className="flex justify-between">
                  <span>Base Price:</span>
                  <span>${BASE_PRICE}</span>
                </div>
                {selectedWood && selectedWood.price > 0 && (
                  <div className="flex justify-between">
                    <span>{selectedWood.name}:</span>
                    <span>+${selectedWood.price}</span>
                  </div>
                )}
                {selectedMetal && selectedMetal.price > 0 && (
                  <div className="flex justify-between">
                    <span>{selectedMetal.name}:</span>
                    <span>+${selectedMetal.price}</span>
                  </div>
                )}
                {selectedFabric && (
                  <div className="flex justify-between">
                    <span>{selectedFabric.name}:</span>
                    <span>+${selectedFabric.price}</span>
                  </div>
                )}
              </div>

              <button
                onClick={exportConfig}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2 shadow-lg"
              >
                <Download className="h-5 w-5" />
                Export Configuration
              </button>

              <button className="w-full mt-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 px-4 rounded-lg transition">
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-600 dark:text-gray-400 py-8 mt-8 border-t border-gray-200 dark:border-gray-700">
          <p>Built with React, Three.js, and TypeScript by Paul Nix</p>
          <a
            href="https://paulnix.co.uk"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← Back to Portfolio
          </a>
        </div>
      </main>
    </div>
  );
}

export default App;
