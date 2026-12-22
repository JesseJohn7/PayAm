#![no_std]
use soroban_sdk::{contract, contracterror, contractevent, contractimpl, contracttype, token, Address, BytesN, Env};

#[contracttype]
pub enum DataKey { Token, Merchant, Order(BytesN<32>) }

#[contracterror]
#[derive(Copy, Clone, Debug, PartialEq)]
#[repr(u32)]
pub enum Error { AlreadyPaid = 1, InvalidAmount = 2 }

#[contractevent]
pub struct Paid {
    #[topic]
    pub order_id: BytesN<32>,
    pub payer: Address,
    pub amount: i128,
}

#[contract]
pub struct PayAm;

#[contractimpl]
impl PayAm {
    pub fn __constructor(env: Env, token: Address, merchant: Address) {
        env.storage().instance().set(&DataKey::Token, &token);
        env.storage().instance().set(&DataKey::Merchant, &merchant);
    }

    pub fn pay(env: Env, payer: Address, order_id: BytesN<32>, amount: i128) -> Result<(), Error> {
        payer.require_auth();
        if amount <= 0 { return Err(Error::InvalidAmount); }
        let key = DataKey::Order(order_id.clone());
        if env.storage().persistent().has(&key) { return Err(Error::AlreadyPaid); }
        let token_id: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        let merchant: Address = env.storage().instance().get(&DataKey::Merchant).unwrap();
        token::Client::new(&env, &token_id).transfer(&payer, &merchant, &amount);
        env.storage().persistent().set(&key, &amount);
        Paid { order_id, payer, amount }.publish(&env);
        Ok(())
    }
}

mod test;