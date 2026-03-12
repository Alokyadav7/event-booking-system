import Event from "../models/Event.js";

export const createEvent = async (req, res) => {

    try {

        const { name, date, capacity } = req.body;

        const event = await Event.create({
            name,
            date,
            capacity,
            availableSeats: capacity
        });

        res.status(201).json(event);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }
};



export const getEvents = async (req, res) => {

    try {

        const { start, end, page = 1, limit = 10 } = req.query;

        const query = {};

        if (start && end) {
            query.date = {
                $gte: new Date(start),
                $lte: new Date(end)
            };
        }

        const events = await Event.find(query)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        res.json(events);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

};



export const updateEvent = async (req, res) => {

    try {

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(event);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

};



export const deleteEvent = async (req, res) => {

    try {

        await Event.findByIdAndDelete(req.params.id);

        res.json({ message: "Event deleted successfully" });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

};
