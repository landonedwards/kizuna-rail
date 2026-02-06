import { monthNumToText } from '../../includes/helpers.js';
import { getRouteById, getSchedulesByRoute } from '../../models/model.js';

export default async (req, res) => {
    const { routeId } = req.params;
    const details = await getRouteById(routeId);
    details.schedules = await getSchedulesByRoute(routeId);


    // getCompleteRouteDetails instead
    const textMonths = details.operatingMonths.map(monthNumToText);

    res.render('routes/details', { 
        title: 'Route Details',
        details,
        months: textMonths
    });
};