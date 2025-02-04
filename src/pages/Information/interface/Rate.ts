import EventStatus from "./EventStatus";
import SuccessRate from "./SuccessRate";

export default interface Rate {
    season: number;
    experience: string;
    monsterDrop: string;
    reset: string;
    masterReset: string;
    maxStats: number;
    successRates: SuccessRate;
    events: EventStatus;
}
