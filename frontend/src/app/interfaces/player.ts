export interface Player {
    id?: number;
    long_name: string;
    player_positions: string;
    club_name: string;
    nationality_name: string;
    fifa_version: number;
    player_face_url: string;
    age: number;
    value_eur: number;

    // Habilidades
    overall?: number;
    potential?: number;
    pace?: number;
    shooting?: number;
    passing?: number;
    dribbling?: number;
    defending?: number;
    physic?: number;
    player_traits?: string;

    [key: string]: any;
}
