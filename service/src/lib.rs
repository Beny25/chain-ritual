use linera_sdk::{
    Service,
    abi::{ServiceAbi, WithServiceAbi},
    ServiceRuntime,
};
use serde::{Serialize, Deserialize};

pub struct ChainRitualService;

impl WithServiceAbi for ChainRitualService {
    type Abi = ChainRitualServiceAbi;
}

#[derive(Clone, Serialize, Deserialize)]
pub struct ChainRitualServiceAbi;

impl ServiceAbi for ChainRitualServiceAbi {
    type Query = ();
    type QueryResponse = u64;
}

impl Service for ChainRitualService {
    type Parameters = ();

    async fn new(_runtime: ServiceRuntime<Self>) -> Self {
        Self
    }

    async fn handle_query(
        &self,
        _query: (),
    ) -> u64 {
        0
    }
}

