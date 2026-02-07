import { getAllRoutes, getListOfRegions, getListOfSeasons } from '../../models/model.js';

export default async (req, res) => {
    const regions = await getListOfRegions();
    const routes = await getAllRoutes();
    const seasons = await getListOfSeasons();

    const { region, season } = req.query;

    const filteredRoutes = routes.filter((route) => {
      // Convert both to lowercase to ensure "Central" matches "central"
      const routeRegion = route.region ? route.region.toLowerCase() : "";
      const queryRegion = region ? region.toLowerCase() : "all";

      const matchesRegion = queryRegion === "all" || routeRegion === queryRegion;

      const routeSeason = route.bestSeason ? route.bestSeason.toLowerCase() : "";
      const querySeason = season ? season.toLowerCase() : "all";

      const matchesSeason = querySeason === "all" || routeSeason === querySeason;

      return matchesRegion && matchesSeason;
    });

    res.render('routes/list', { 
        title: 'Scenic Train Routes',
        regions,
        routes: filteredRoutes,
        seasons
    });
};