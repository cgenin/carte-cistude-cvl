import type { FeatureCollection, Geometry } from 'geojson';

/**
 * Charge un fichier de données qgis2web (`var json_xxx = {...};`) placé dans public/data/.
 *
 * Les fichiers sont gardés tels quels : on les charge avec une balise <script>, à l'exécution,
 * puis on lit la variable globale qu'ils déclarent. Ils ne passent donc pas dans le bundle
 * JavaScript (14 Mo), et un nouvel export QGIS peut les remplacer directement.
 */
export function loadQgis2webData<G extends Geometry>(
  file: string,
  varName: string,
): Promise<FeatureCollection<G>> {
  const globals = window as unknown as Record<string, unknown>;
  const read = () => globals[varName] as FeatureCollection<G> | undefined;

  const already = read();
  if (already) return Promise.resolve(already);

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}data/${file}`;
    script.async = true;
    script.onload = () => {
      const data = read();
      if (data) resolve(data);
      else reject(new Error(`Le fichier ${file} ne déclare pas la variable ${varName}.`));
    };
    script.onerror = () => reject(new Error(`Impossible de charger le fichier ${file}.`));
    document.head.appendChild(script);
  });
}
