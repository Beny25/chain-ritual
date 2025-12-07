use linera_sdk::{
    Contract, ContractRuntime,
    abi::{ContractAbi, WithContractAbi},
};
use serde::{Serialize, Deserialize};

#[derive(Serialize, Deserialize, Clone, Debug, Default)]
pub struct State {
    pub counter: u64,
}

pub struct ChainRitualContract {
    pub state: State,
}

impl WithContractAbi for ChainRitualContract {
    type Abi = ChainRitualAbi;
}

#[derive(Clone, Serialize, Deserialize)]
pub struct ChainRitualAbi;

impl ContractAbi for ChainRitualAbi {
    type Operation = Operation;
    type Response = u64;
}

#[derive(Clone, Serialize, Deserialize, Debug)]
pub enum Operation {
    Increment,
}

impl Contract for ChainRitualContract {
    type Message = ();
    type Parameters = ();
    type InstantiationArgument = ();
    type EventValue = String;

    async fn load(_runtime: ContractRuntime<Self>) -> Self {
        Self {
            state: State::default(),
        }
    }

    async fn instantiate(&mut self, _argument: Self::InstantiationArgument) {
        // nothing
    }

    async fn execute_operation(
        &mut self,
        operation: Operation,
    ) -> u64 {
        match operation {
            Operation::Increment => {
                self.state.counter += 1;
            }
        }
        self.state.counter
    }

    async fn execute_message(&mut self, _message: ()) {
        // no messages
    }

    async fn store(self) {
        // nothing to store manually (Linera handles it)
    }
}

linera_sdk::contract!(ChainRitualContract);
