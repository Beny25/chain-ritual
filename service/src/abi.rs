use serde::{Serialize, Deserialize};

#[derive(Serialize, Deserialize)]
pub enum RitualOperation {
    Increment,
}

#[derive(Serialize, Deserialize)]
pub enum RitualMessage {}

#[derive(Serialize, Deserialize)]
pub enum RitualQuery {}

#[derive(Serialize, Deserialize)]
pub struct RitualResponse {
    pub counter: u64,
}

pub struct RitualAbi;

