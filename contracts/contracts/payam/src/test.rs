#![cfg(test)]
use super::*;
use soroban_sdk::{testutils::Address as _, token, Address, BytesN, Env};

#[test]
fn pays_once_only() {
    let env = Env::default();
    env.mock_all_auths();
    let payer = Address::generate(&env);
    let merchant = Address::generate(&env);
    let asset = env.register_stellar_asset_contract_v2(Address::generate(&env)).address();
    token::StellarAssetClient::new(&env, &asset).mint(&payer, &1_000);
    let app = PayAmClient::new(&env, &env.register(PayAm, (asset.clone(), merchant.clone())));
    let id = BytesN::from_array(&env, &[1; 32]);

    app.pay(&payer, &id, &400);

    assert_eq!(token::Client::new(&env, &asset).balance(&merchant), 400);
    assert_eq!(app.try_pay(&payer, &id, &400), Err(Ok(Error::AlreadyPaid)));
}