const { log, LogLevel } = require("@peacockproject/core/loggingInterop")
const {
	getVersionedConfig
} = require("@peacockproject/core/configSwizzleManager")

module.exports = function hitmanCampaignDemoPlugin(controller) {
	log(LogLevel.INFO, "Loading HitmanCampaignDemo Plugin...")
	controller.addMission({
		Data: {
			EnableSaving: true,
			Objectives: [
				{
					Id: "e75478f8-36e2-464d-b2ac-f5b3bcfe0725",
					Category: "primary",
					ObjectiveType: "setpiece",
					DisplayAsKillObjective: true,
					ForceShowOnLoadingScreen: true,
					IsHidden: false,
					BriefingName:
						"$($repository 6bffc1f0-6039-4862-b821-027a5dad3bae).Name",
					Image: "images/campaign_demo/bank/target_mc_targetface.jpg",
					HUDTemplate: {
						display: "Eliminate Target McTargetface"
					},
					BriefingText: "Eliminate Target McTargetface",
					SuccessEvent: {
						EventName: "Kill",
						EventValues: {
							RepositoryId:
								"6bffc1f0-6039-4862-b821-027a5dad3bae"
						}
					}
				}
			],
			GameDifficulties: [
				{
					Difficulty: "easy",
					Bricks: []
				},
				{
					Difficulty: "normal",
					Bricks: []
				},
				{
					Difficulty: "hard",
					Bricks: []
				}
			],
			Bricks: [],
			DevOnlyBricks: [],
			Entrances: ["6ba75011-7675-4843-9b9b-3e3618c30c97"],
			GameChangers: [],
			GameChangerReferences: []
		},
		Metadata: {
			Id: "f71db402-38ef-4af6-b35b-34eedf432c87",
			IsPublished: true,
			Title: "UI_BANK_TITLE",
			Description: "UI_BANK_DESC",
			CodeName_Hint: "New York",
			ScenePath:
				"assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity",
			TileImage: "images/campaign_demo/bank/tile.jpg",
			Location: "LOCATION_GREEDY_RACCOON",
			LastUpdate: "2025-05-02T19:44:00.000Z",
			CreationTimestamp: "2025-05-02T19:44:00.000Z",
			CreatorUserId: "a38f1dce-a7af-4a3c-a47a-5a94db8c0ed9",
			Type: "mission",
			Release: "3.0.0",
			Entitlements: ["H2_LEGACY_EXPANSION"]
		},
		UserData: {},
		SMF: {}
	})
	controller.configManager.configs["Entrances"][
		"assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity"
	] = ["6ba75011-7675-4843-9b9b-3e3618c30c97"]
	const locations = controller.configManager.getVersionedConfig(
		"LocationsData",
		"h3",
		false
	)
	locations.parents["LOCATION_PARENT_MODLANDIA"] = {
		Id: "LOCATION_PARENT_MODLANDIA",
		Guid: "c023b8bb-950a-4008-8270-adde38b48ebc",
		DisplayNameLocKey: "",
		GameAsset: "",
		Type: "location",
		Subtype: "location",
		RMTPrice: -1,
		GamePrice: -1,
		IsPurchasable: false,
		IsPublished: true,
		IsDroppable: false,
		Capabilities: [],
		Qualities: {},
		Properties: {
			Icon: "images/locations/modlandia/tile.jpg",
			LockedIcon: "images/locations/modlandia/tile.jpg",
			DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
			DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
			IsLocked: false,
			UpcomingContent: false,
			UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
			Background: "images/locations/modlandia/background.jpg",
			Order: 0,
			LimitedLoadout: false,
			NormalLoadoutUnlock: "",
			ProgressionKey: "LOCATION_MODLANDIA",
			Season: 1,
			RequiredResources: [
				"[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown.entity].entitytemplate"
			],
			Entitlements: []
		}
	}
	locations.children["LOCATION_MODTOWN"] = {
		Id: "LOCATION_MODTOWN",
		Guid: "0751ae96-2fe5-4026-b517-28ccdc4083a9",
		Type: "location",
		Subtype: "sublocation",
		RMTPrice: -1,
		GamePrice: -1,
		IsPurchasable: false,
		IsPublished: true,
		IsDroppable: false,
		Capabilities: [],
		Qualities: {},
		Properties: {
			ParentLocation: "LOCATION_PARENT_MODLANDIA",
			Icon: "images/campaign_demo/modtown/tile.jpg",
			LockedIcon: "images/campaign_demo/modtown/tile.jpg",
			DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
			DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
			IsLocked: false,
			UpcomingContent: false,
			UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
			Background: "images/campaign_demo/modtown/background.jpg",
			Order: 0,
			LimitedLoadout: false,
			ProgressionKey: "LOCATION_MODTOWN",
			CreateContractId: "4ade834f-4c61-497b-8fbe-05bb0dfa2244",
			HideProgression: false,
			RequiredResources: [
				"[assembly:/_pro/scenes/missions/campaign_demo/modtown/scene_modtown.entity].entitytemplate"
			],
			Entitlements: []
		}
	}
	controller.missionsInLocation.h3["LOCATION_MODTOWN"] = [
		"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
	]

	const userDefault = getVersionedConfig("UserDefault", "h3", false)
	userDefault.Extensions.progression.Locations[
		"LOCATION_PARENT_MODLANDIA"
	] = {
		Xp: 0,
		Level: 0,
		PreviouslySeenXp: 0
	}
	controller.addMission({
		Data: {
			EnableSaving: true,
			Objectives: [
				{
					Id: "8c0ef36d-596f-43b5-9683-f42fa23ffbb6",
					Category: "primary",
					ObjectiveType: "setpiece",
					DisplayAsKillObjective: true,
					ForceShowOnLoadingScreen: true,
					IsHidden: false,
					BriefingName:
						"$($repository 3ad08b0b-5338-4455-9d02-5a5ac08a2276).Name",
					Image: "images/campaign_demo/modtown/super_targetman.jpg",
					HUDTemplate: {
						display: "Eliminate Super Targetman"
					},
					BriefingText: "Eliminate Super Targetman",
					SuccessEvent: {
						EventName: "Kill",
						EventValues: {
							RepositoryId:
								"3ad08b0b-5338-4455-9d02-5a5ac08a2276"
						}
					}
				},
				{
					Id: "96625251-9964-4ebb-b8af-821631adaaa8",
					Category: "primary",
					ObjectiveType: "custom",
					ForceShowOnLoadingScreen: true,
					Image: "images/unlockables/item_perspective_c50f7a57-9e72-4029-b6f5-5ca125ee44ed_0.jpg",
					BriefingName: "Get the Kill List",
					BriefingText:
						"Super Targetman carries a USB stick with a kill list on it. Take it from him.",
					HUDTemplate: {
						display: "Get the kill list from Super Targetman",
						iconType: 17
					},
					Type: "statemachine",
					Definition: {
						Scope: "session",
						Context: {
							Targets: [
								"44f8a6bd-453d-450c-8c93-33e079abfbf6"
							]
						},
						States: {
							Start: {
								ItemPickedUp: {
									Condition: {
										$inarray: {
											in: "$.Targets",
											"?": {
												$eq: [
													"$.#",
													"$Value.RepositoryId"
												]
											}
										}
									},
									Transition: "Success"
								}
							}
						}
					}
				},
				{
					Id: "54f91b1a-6b5b-4a6f-b4b2-99881101c80a",
					Category: "secondary",
					ObjectiveType: "custom",
					DisplayAsKillObjective: true,
					ForceShowOnLoadingScreen: true,
					ExcludeFromScoring: true,
					Image: "images/campaign_demo/modtown/super_sidekick.jpg",
					BriefingName: "(Optional) Super Sidekick",
					BriefingText: "Eliminate Super Sidekick",
					LongBriefingText: "$loc NPC_SUPER_SIDEKICK_DESC",
					HUDTemplate: {
						optional: true,
						display: "Eliminate Super Sidekick"
					},
					Type: "statemachine",
					Definition: {
						Scope: "session",
						Context: {
							Targets: [
								"fcf37465-1e5b-461f-8929-7b9467512bee"
							]
						},
						States: {
							Start: {
								Kill: {
									Condition: {
										$inarray: {
											in: "$.Targets",
											"?": {
												$eq: [
													"$.#",
													"$Value.RepositoryId"
												]
											}
										}
									},
									Transition: "Success"
								}
							}
						}
					}
				},
				{
					Id: "67629c19-84ec-404f-8649-6a73afd4dbf1",
					Category: "secondary",
					ObjectiveType: "custom",
					ForceShowOnLoadingScreen: true,
					ExcludeFromScoring: true,
					Image: "images/campaign_demo/modtown/rubber_duck.jpg",
					BriefingName: "(Optional) Destroy the Rubber Duck",
					BriefingText:
						"Super Targetman loves the rubber duck on the desk. Destroy it.",
					HUDTemplate: {
						optional: true,
						display: "Destroy the rubber duck",
						iconType: 17
					},
					Type: "statemachine",
					Definition: {
						Scope: "session",
						States: {
							Start: {
								RubberDuckDestroyed: {
									Transition: "Success"
								}
							}
						}
					}
				}
			],
			GameDifficulties: [
				{
					Difficulty: "easy",
					Bricks: []
				},
				{
					Difficulty: "normal",
					Bricks: []
				},
				{
					Difficulty: "hard",
					Bricks: []
				}
			],
			Bricks: [],
			DevOnlyBricks: [],
			Entrances: [
				"0cd9e0da-774d-4dd5-adb2-a45d31416cad",
				"a8a37fb5-9c42-4181-ab1e-034eade2e583",
				"dbdc4087-4c09-4e32-b6f5-571c875f3900",
				"42a8637a-2c12-4a2e-bbd4-592f26544dda",
				"9bf4ef85-36bc-4f75-bf7a-de5db72bef34",
				"7c2e9b14-5d38-4a6f-8e01-b94d6f20a3c5"
			],
			GameChangers: [],
			GameChangerReferences: []
		},
		Metadata: {
			Id: "6b7459e0-7dd8-4ef4-9747-61458f9d7da9",
			IsPublished: true,
			Title: "UI_MODTOWN_TITLE",
			Description: "UI_MODTOWN_DESC",
			CodeName_Hint: "Modtown",
			ScenePath:
				"assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown.entity",
			TileImage: "images/campaign_demo/modtown/tile.jpg",
			Location: "LOCATION_MODTOWN",
			LastUpdate: "2025-05-02T19:44:00.000Z",
			CreationTimestamp: "2025-05-02T19:44:00.000Z",
			CreatorUserId: "a38f1dce-a7af-4a3c-a47a-5a94db8c0ed9",
			Type: "mission",
			Release: "3.0.0",
			Entitlements: ["H2_LEGACY_EXPANSION"]
		},
		UserData: {},
		SMF: {}
	})
	controller.configManager.configs["Entrances"][
		"assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown.entity"
	] = [
		"0cd9e0da-774d-4dd5-adb2-a45d31416cad",
		"a8a37fb5-9c42-4181-ab1e-034eade2e583",
		"dbdc4087-4c09-4e32-b6f5-571c875f3900",
		"42a8637a-2c12-4a2e-bbd4-592f26544dda",
		"9bf4ef85-36bc-4f75-bf7a-de5db72bef34",
		"7c2e9b14-5d38-4a6f-8e01-b94d6f20a3c5"
	]
	controller.configManager.configs["AgencyPickups"][
		"assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown.entity"
	] = [
		"788279a8-bd71-4c9c-b257-ffd7ecbf2b19",
		"f9a519eb-22f4-443d-b0af-1a613247bdac"
	]

	const modtownChallenges = [
		{
			group: {
				Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Image: "images/challenges/categories/assassination/tile.jpg",
				Icon: "challenge_category_assassination",
				CategoryId: "assassination",
				Description:
					"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_SIGNATUREKILL",
				OrderIndex: 0,
				Challenges: []
			},
			challenges: [
				{
					Id: "ba334901-1089-402c-8dfe-98faad31962e",
					Name: "UI_CHALLENGES_MODTOWN_SIDEKICK_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/sidekick.jpg",
					Description: "UI_CHALLENGES_MODTOWN_SIDEKICK_DESC",
					Rewards: {
						MasteryXP: 2000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Kill: {
									Condition: {
										$eq: [
											"$Value.RepositoryId",
											"fcf37465-1e5b-461f-8929-7b9467512bee"
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "easy", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "e9b4ad69-32ad-487a-9ee5-0639b9b2a181",
					Name: "UI_CHALLENGES_MODTOWN_DUCK_ROOM_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/duck_room.jpg",
					Description: "UI_CHALLENGES_MODTOWN_DUCK_ROOM_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								TargetEnteredDuckRoom: {
									Transition: "InTheRoom"
								}
							},
							InTheRoom: {
								TargetLeftDuckRoom: {
									Transition: "Start"
								},
								Kill: {
									Condition: {
										$eq: [
											"$Value.RepositoryId",
											"3ad08b0b-5338-4455-9d02-5a5ac08a2276"
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "3c63888d-7d1c-49ae-a577-7d749e1f22ff",
					Name: "UI_CHALLENGES_MODTOWN_DUCK_BOMB_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/duck_bomb.jpg",
					Description: "UI_CHALLENGES_MODTOWN_DUCK_BOMB_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Kill: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.RepositoryId",
													"3ad08b0b-5338-4455-9d02-5a5ac08a2276"
												]
											},
											{
												$eq: [
													"$Value.KillItemRepositoryId",
													"356b016c-fdb3-47d3-913c-3973e6a5a8cf"
												]
											}
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "22f0f339-fc09-4f8b-b3e6-b7040f88a4e0",
					Name: "UI_CHALLENGES_MODTOWN_CHANDELIER_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/chandelier.jpg",
					Description: "UI_CHALLENGES_MODTOWN_CHANDELIER_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Kill: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.RepositoryId",
													"3ad08b0b-5338-4455-9d02-5a5ac08a2276"
												]
											},
											{
												$eq: [
													"$Value.SetPieceId",
													"0f10f4d2-e959-4505-9d2d-5d04ff39c6bf"
												]
											}
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "ff0f6242-a504-4d05-9de4-9702073da503",
					Name: "UI_CHALLENGES_MODTOWN_VERSATILE_HEADSHOT_NAME",
					ImageName:
						"images/challenges/profile_challenges/generic_location_47_headshot.jpg",
					Description:
						"UI_CHALLENGES_MODTOWN_VERSATILE_HEADSHOT_DESC",
					Rewards: {
						MasteryXP: 2000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Kill: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													true
												]
											},
											{
												$eq: [
													"$Value.IsHeadshot",
													true
												]
											}
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "b44d3952-9984-4a7b-a57e-a4049c6a9d27",
					Name: "UI_CHALLENGES_MODTOWN_VERSATILE_POISON_NAME",
					ImageName:
						"images/challenges/profile_challenges/generic_location_47_poison.jpg",
					Description:
						"UI_CHALLENGES_MODTOWN_VERSATILE_POISON_DESC",
					Rewards: {
						MasteryXP: 2000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Kill: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													true
												]
											},
											{
												$eq: [
													"$Value.KillClass",
													"poison"
												]
											}
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "cadcfdde-d88c-4b39-a815-c3cd302666f4",
					Name: "UI_CHALLENGES_MODTOWN_VERSATILE_ACCIDENT_NAME",
					ImageName:
						"images/challenges/profile_challenges/generic_location_47_accident.jpg",
					Description:
						"UI_CHALLENGES_MODTOWN_VERSATILE_ACCIDENT_DESC",
					Rewards: {
						MasteryXP: 2000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Kill: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													true
												]
											},
											{
												$eq: [
													"$Value.Accident",
													true
												]
											}
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "2b217252-535b-4804-855b-044205ca9a5e",
					Name: "UI_CHALLENGES_MODTOWN_VERSATILE_DROWN_NAME",
					ImageName:
						"images/challenges/profile_challenges/generic_location_47_drown.jpg",
					Description:
						"UI_CHALLENGES_MODTOWN_VERSATILE_DROWN_DESC",
					Rewards: {
						MasteryXP: 2000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Kill: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													true
												]
											},
											{
												$eq: [
													"$Value.KillMethodStrict",
													"accident_drown"
												]
											}
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "bd9f942a-b489-4126-8f9e-67fd509f2469",
					Name: "UI_CHALLENGES_MODTOWN_VERSATILE_FIBER_NAME",
					ImageName:
						"images/challenges/profile_challenges/generic_location_47_fiberwire.jpg",
					Description:
						"UI_CHALLENGES_MODTOWN_VERSATILE_FIBER_DESC",
					Rewards: {
						MasteryXP: 2000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Kill: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													true
												]
											},
											{
												$eq: [
													"$Value.KillItemCategory",
													"fiberwire"
												]
											}
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "e3a71910-1a77-467e-95f3-dbff91a0d035",
					Name: "UI_CHALLENGES_MODTOWN_VERSATILE_NAME",
					ImageName:
						"images/challenges/profile_challenges/generic_location_47_versatile.jpg",
					Description: "UI_CHALLENGES_MODTOWN_VERSATILE_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
					Icon: "challenge_category_assassination",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Constants: {
							RequiredChallenges: [
								"ff0f6242-a504-4d05-9de4-9702073da503",
								"b44d3952-9984-4a7b-a57e-a4049c6a9d27",
								"cadcfdde-d88c-4b39-a815-c3cd302666f4",
								"2b217252-535b-4804-855b-044205ca9a5e",
								"bd9f942a-b489-4126-8f9e-67fd509f2469"
							]
						},
						Context: {
							CompletedChallenges: []
						},
						ContextListeners: {
							CompletedChallenges: {
								comparand: "$.RequiredChallenges",
								type: "challengetree"
							}
						},
						Scope: "profile",
						States: {
							Start: {
								ChallengeCompleted: [
									{
										$pushunique: [
											"CompletedChallenges",
											"$Value.ChallengeId"
										]
									},
									{
										Condition: {
											$all: {
												"?": {
													$any: {
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														},
														in: "$.CompletedChallenges"
													}
												},
												in: "$.RequiredChallenges"
											}
										},
										Transition: "Success"
									}
								]
							}
						}
					},
					Tags: ["story", "hard", "assassination"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				}
			]
		},
		{
			group: {
				Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Image: "images/challenges/categories/discovery/tile.jpg",
				Icon: "challenge_category_discovery",
				CategoryId: "discovery",
				Description:
					"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_EXPLORATION",
				OrderIndex: 1,
				Challenges: []
			},
			challenges: [
				{
					Id: "3e349975-6687-478f-a707-3b83f5c09ad7",
					Name: "UI_CHALLENGES_MODTOWN_CHAMELEON_NAME",
					ImageName:
						"images/challenges/profile_challenges/generic_location_47_chameleon.jpg",
					Description: "UI_CHALLENGES_MODTOWN_CHAMELEON_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
					Icon: "challenge_category_discovery",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Constants: {
							EligibleDisguises: [
								"a745ca17-3a7e-4c15-8219-6a5d6245ac7f",
								"f0a52fef-608a-4fa8-9fd6-bd5c15506188",
								"ac636da9-fd3a-4019-816a-6333e0c4298e",
								"cac0081e-9eb0-4fbf-ba23-70c2815f0874",
								"3c06f6f8-e682-42bb-b1fc-768d25f9eb4d"
							]
						},
						Context: {
							DisguiseEquipped: []
						},
						ContextListeners: {
							DisguiseEquipped: {
								count: "($.DisguiseEquipped).Count",
								total: "($.EligibleDisguises).Count",
								type: "challengecounter"
							}
						},
						Scope: "profile",
						States: {
							Start: {
								Disguise: [
									{
										Condition: {
											$any: {
												"?": {
													$eq: ["$.#", "$Value"]
												},
												in: "$.EligibleDisguises"
											}
										},
										Actions: {
											$pushunique: [
												"DisguiseEquipped",
												"$Value"
											]
										}
									},
									{
										Condition: {
											$all: {
												"?": {
													$any: {
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														},
														in: "$.DisguiseEquipped"
													}
												},
												in: "$.EligibleDisguises"
											}
										},
										Transition: "Success"
									}
								]
							}
						}
					},
					Tags: ["story", "hard", "discovery"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				}
			]
		},
		{
			group: {
				Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Image: "images/challenges/categories/feats/tile.jpg",
				Icon: "challenge_category_feats",
				CategoryId: "feats",
				Description:
					"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_COMMUNITY",
				OrderIndex: 2,
				Challenges: []
			},
			challenges: [
				{
					Id: "73689b4d-29fb-499b-a1f9-16cf1253ae45",
					Name: "UI_CHALLENGES_MODTOWN_DUCK_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/duck.jpg",
					Description: "UI_CHALLENGES_MODTOWN_DUCK_DESC",
					Rewards: {
						MasteryXP: 2000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
					Icon: "challenge_category_feats",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								RubberDuckDestroyed: {
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "easy"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "da77b1c8-2847-41d1-8d5e-774e0f795c9b",
					Name: "UI_CHALLENGES_MODTOWN_PHONE_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/phone.jpg",
					Description: "UI_CHALLENGES_MODTOWN_PHONE_DESC",
					Rewards: {
						MasteryXP: 2000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
					Icon: "challenge_category_feats",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								PhoneMeetingStarted: {
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "easy"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "3e8a51d7-c924-4b60-9f17-a2d05c6be843",
					Name: "UI_CHALLENGES_MODTOWN_MOTORCYCLE_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/motorcycle.jpg",
					Description: "UI_CHALLENGES_MODTOWN_MOTORCYCLE_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
					Icon: "challenge_category_feats",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								exit_gate: {
									Condition: {
										$eq: [
											"$Value.RepositoryId",
											"651168a0-7f7e-4135-8ebe-97b6ebe3f894"
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "8ce20c4e-cc04-4182-b88a-1183d4894d72",
					Name: "UI_CHALLENGES_MODTOWN_HAMMER_TIME_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/hammer_box.jpg",
					Description: "UI_UNLOCKABLE_REDACTED_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
					Icon: "challenge_category_feats",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								Pacify: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.RepositoryId",
													"fcf37465-1e5b-461f-8929-7b9467512bee"
												]
											},
											{
												$eq: [
													"$Value.KillItemRepositoryId",
													"3c24c96a-557c-472a-9d71-1a235d7383a7"
												]
											}
										]
									},
									Transition: "KnockedOut"
								}
							},
							KnockedOut: {
								BodyHidden: {
									Condition: {
										$eq: [
											"$Value.RepositoryId",
											"fcf37465-1e5b-461f-8929-7b9467512bee"
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "b7d1f0a3-5c6e-4f29-9a84-2e1d7c3b6f58",
					Name: "UI_CHALLENGES_MODTOWN_POND_NAME",
					ImageName:
						"images/campaign_demo/modtown/challenges/pond.jpg",
					Description: "UI_UNLOCKABLE_REDACTED_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
					Icon: "challenge_category_feats",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								TargetCameToPond: {
									Transition: "AtThePond"
								}
							},
							AtThePond: {
								TargetLeftPond: {
									Transition: "Start"
								},
								Kill: {
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.RepositoryId",
													"3ad08b0b-5338-4455-9d02-5a5ac08a2276"
												]
											},
											{
												$eq: [
													"$Value.KillMethodStrict",
													"accident_drown"
												]
											}
										]
									},
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "medium"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				}
			]
		},
		{
			group: {
				Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Image: "images/challenges/categories/classic/tile.jpg",
				Icon: "profile",
				CategoryId: "classic",
				Description: "",
				OrderIndex: 4,
				Challenges: []
			},
			challenges: [
				{
					Id: "6d87e25e-2161-4f3f-a046-06c4b27945bb",
					Name: "UI_CHALLENGES_MODTOWN_SNIPER_ASSASSIN_NAME",
					ImageName:
						"images/challenges/profile_challenges/classics_normal_47_sniper_assassin.jpg",
					Description:
						"UI_CHALLENGES_MODTOWN_SNIPER_ASSASSIN_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
					Icon: "profile",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Context: {
							Witnesses: [],
							Targets: [],
							RecordingDestroyed: true
						},
						Scope: "session",
						States: {
							Start: {
								ContractEnd: {
									Condition: {
										$and: [
											{
												$eq: [
													true,
													"$.RecordingDestroyed"
												]
											},
											{
												$all: {
													in: "$.Witnesses",
													"?": {
														$any: {
															in: "$.Targets",
															"?": {
																$eq: [
																	"$.#",
																	"$.##"
																]
															}
														}
													}
												}
											}
										]
									},
									Transition: "Success"
								},
								Witnesses: {
									Condition: {
										$any: {
											in: "$Value",
											"?": {
												$pushunique: [
													"Witnesses",
													"$.#"
												]
											}
										}
									}
								},
								Spotted: {
									Condition: {
										$any: {
											in: "$Value",
											"?": {
												$pushunique: [
													"Witnesses",
													"$.#"
												]
											}
										}
									}
								},
								Kill: [
									{
										Condition: {
											$or: [
												{
													$and: [
														{
															$not: {
																$contains:
																	[
																		"$Value.KillItemCategory",
																		"sniperrifle"
																	]
															}
														},
														{
															$eq: [
																"$Value.IsTarget",
																true
															]
														}
													]
												},
												{
													$and: [
														{
															$eq: [
																"$Value.IsTarget",
																false
															]
														},
														{
															$not: {
																$eq: [
																	"$Value.KillContext",
																	1
																]
															}
														}
													]
												}
											]
										},
										Transition: "Failure"
									},
									{
										Condition: {
											$and: [
												{
													$eq: [
														"$Value.IsTarget",
														false
													]
												},
												{
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											]
										},
										Actions: {
											$pushunique: [
												"Targets",
												"$Value.RepositoryId"
											]
										}
									},
									{
										Condition: {
											$eq: ["$Value.IsTarget", true]
										},
										Actions: {
											$pushunique: [
												"Targets",
												"$Value.RepositoryId"
											]
										}
									}
								],
								CrowdNPC_Died: {
									Transition: "Failure"
								},
								SecuritySystemRecorder: [
									{
										Actions: {
											$set: [
												"RecordingDestroyed",
												false
											]
										},
										Condition: {
											$eq: [
												"$Value.event",
												"spotted"
											]
										}
									},
									{
										Actions: {
											$set: [
												"RecordingDestroyed",
												true
											]
										},
										Condition: {
											$or: [
												{
													$eq: [
														"$Value.event",
														"erased"
													]
												},
												{
													$eq: [
														"$Value.event",
														"destroyed"
													]
												}
											]
										}
									}
								]
							}
						}
					},
					Tags: ["story", "hard", "sniper", "classic"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "64292d66-6174-49c8-a634-03b9f69b367a",
					Name: "UI_CHALLENGES_MODTOWN_SILENT_ASSASSIN_NAME",
					ImageName:
						"images/challenges/profile_challenges/classics_normal_47_silent_assassin.jpg",
					Description:
						"UI_CHALLENGES_MODTOWN_SILENT_ASSASSIN_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
					Icon: "profile",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Context: {
							Witnesses: [],
							KilledTargets: [],
							RecordingDestroyed: true,
							LastAccidentTime: 0
						},
						Scope: "session",
						States: {
							Start: {
								ContractEnd: {
									Condition: {
										$and: [
											{
												$eq: [
													true,
													"$.RecordingDestroyed"
												]
											},
											{
												$all: {
													in: "$.Witnesses",
													"?": {
														$any: {
															in: "$.KilledTargets",
															"?": {
																$eq: [
																	"$.#",
																	"$.##"
																]
															}
														}
													}
												}
											}
										]
									},
									Transition: "Success"
								},
								AccidentBodyFound: {
									$set: [
										"LastAccidentTime",
										"$Timestamp"
									]
								},
								Witnesses: {
									Condition: {
										$any: {
											in: "$Value",
											"?": {
												$pushunique: [
													"Witnesses",
													"$.#"
												]
											}
										}
									}
								},
								Spotted: {
									Condition: {
										$any: {
											in: "$Value",
											"?": {
												$pushunique: [
													"Witnesses",
													"$.#"
												]
											}
										}
									}
								},
								Kill: [
									{
										Condition: {
											$and: [
												{
													$eq: [
														"$Value.IsTarget",
														false
													]
												},
												{
													$not: {
														$eq: [
															"$Value.KillContext",
															1
														]
													}
												}
											]
										},
										Transition: "Failure"
									},
									{
										Condition: {
											$and: [
												{
													$eq: [
														"$Value.IsTarget",
														false
													]
												},
												{
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											]
										},
										Actions: {
											$pushunique: [
												"KilledTargets",
												"$Value.RepositoryId"
											]
										}
									},
									{
										Condition: {
											$eq: ["$Value.IsTarget", true]
										},
										Actions: {
											$pushunique: [
												"KilledTargets",
												"$Value.RepositoryId"
											]
										}
									}
								],
								CrowdNPC_Died: {
									Transition: "Failure"
								},
								MurderedBodySeen: [
									{
										Condition: {
											$eq: [
												"$Value.IsWitnessTarget",
												true
											]
										},
										Actions: {
											$pushunique: [
												"Witnesses",
												"$Value.Witness"
											]
										}
									},
									{
										Condition: {
											$and: [
												{
													$eq: [
														"$Value.IsWitnessTarget",
														false
													]
												},
												{
													$not: {
														$eq: [
															"$.LastAccidentTime",
															"$Timestamp"
														]
													}
												}
											]
										},
										Transition: "Failure"
									}
								],
								SecuritySystemRecorder: [
									{
										Actions: {
											$set: [
												"RecordingDestroyed",
												false
											]
										},
										Condition: {
											$eq: [
												"$Value.event",
												"spotted"
											]
										}
									},
									{
										Actions: {
											$set: [
												"RecordingDestroyed",
												true
											]
										},
										Condition: {
											$or: [
												{
													$eq: [
														"$Value.event",
														"erased"
													]
												},
												{
													$eq: [
														"$Value.event",
														"destroyed"
													]
												}
											]
										}
									}
								]
							}
						}
					},
					Tags: ["story", "hard", "classic"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "7b27e8b6-c4d3-48a9-b288-0005244240f4",
					Name: "UI_CHALLENGES_MODTOWN_SILENT_ASSASSIN_SUIT_NAME",
					ImageName:
						"images/challenges/profile_challenges/classics_normal_47_sa_suit.jpg",
					Description:
						"UI_CHALLENGES_MODTOWN_SILENT_ASSASSIN_SUIT_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
					Icon: "profile",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Context: {
							Witnesses: [],
							Targets: [],
							RecordingDestroyed: true,
							LastAccidentTime: 0
						},
						Scope: "session",
						States: {
							Start: {
								ContractEnd: {
									Condition: {
										$and: [
											{
												$eq: [
													true,
													"$.RecordingDestroyed"
												]
											},
											{
												$all: {
													in: "$.Witnesses",
													"?": {
														$any: {
															in: "$.Targets",
															"?": {
																$eq: [
																	"$.#",
																	"$.##"
																]
															}
														}
													}
												}
											}
										]
									},
									Transition: "Success"
								},
								AccidentBodyFound: {
									$set: [
										"LastAccidentTime",
										"$Timestamp"
									]
								},
								Witnesses: {
									Condition: {
										$any: {
											in: "$Value",
											"?": {
												$pushunique: [
													"Witnesses",
													"$.#"
												]
											}
										}
									}
								},
								Spotted: {
									Condition: {
										$any: {
											in: "$Value",
											"?": {
												$pushunique: [
													"Witnesses",
													"$.#"
												]
											}
										}
									}
								},
								ContractStart: [
									{
										Condition: {
											$eq: [
												"$Value.IsHitmanSuit",
												false
											]
										},
										Transition: "Failure"
									}
								],
								Kill: [
									{
										Condition: {
											$and: [
												{
													$eq: [
														"$Value.IsTarget",
														false
													]
												},
												{
													$not: {
														$eq: [
															"$Value.KillContext",
															1
														]
													}
												}
											]
										},
										Transition: "Failure"
									},
									{
										Condition: {
											$and: [
												{
													$eq: [
														"$Value.IsTarget",
														false
													]
												},
												{
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											]
										},
										Actions: {
											$pushunique: [
												"Targets",
												"$Value.RepositoryId"
											]
										}
									},
									{
										Condition: {
											$eq: ["$Value.IsTarget", true]
										},
										Actions: {
											$pushunique: [
												"Targets",
												"$Value.RepositoryId"
											]
										}
									}
								],
								CrowdNPC_Died: {
									Transition: "Failure"
								},
								MurderedBodySeen: [
									{
										Condition: {
											$eq: [
												"$Value.IsWitnessTarget",
												true
											]
										},
										Actions: {
											$pushunique: [
												"Witnesses",
												"$Value.Witness"
											]
										}
									},
									{
										Condition: {
											$and: [
												{
													$eq: [
														"$Value.IsWitnessTarget",
														false
													]
												},
												{
													$not: {
														$eq: [
															"$.LastAccidentTime",
															"$Timestamp"
														]
													}
												}
											]
										},
										Transition: "Failure"
									}
								],
								SecuritySystemRecorder: [
									{
										Actions: {
											$set: [
												"RecordingDestroyed",
												false
											]
										},
										Condition: {
											$eq: [
												"$Value.event",
												"spotted"
											]
										}
									},
									{
										Actions: {
											$set: [
												"RecordingDestroyed",
												true
											]
										},
										Condition: {
											$or: [
												{
													$eq: [
														"$Value.event",
														"erased"
													]
												},
												{
													$eq: [
														"$Value.event",
														"destroyed"
													]
												}
											]
										}
									}
								],
								Disguise: {
									Transition: "Failure"
								}
							}
						}
					},
					Tags: ["story", "hard", "suitonly", "classic"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "2bc7565d-a171-463a-8461-a4bd7f2803fa",
					Name: "UI_CHALLENGES_MODTOWN_SUIT_ONLY_NAME",
					ImageName:
						"images/challenges/profile_challenges/classics_normal_47_suit_only.jpg",
					Description: "UI_CHALLENGES_MODTOWN_SUIT_ONLY_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
					Icon: "profile",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Scope: "session",
						Context: {},
						States: {
							Start: {
								ContractStart: [
									{
										Condition: {
											$eq: [
												"$Value.IsHitmanSuit",
												false
											]
										},
										Transition: "Failure"
									}
								],
								Disguise: {
									Transition: "Failure"
								},
								ContractEnd: {
									Transition: "Success"
								}
							}
						}
					},
					Tags: ["story", "hard", "classic"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				},
				{
					Id: "8d29f6cf-9779-4092-b9aa-d52793dd90f7",
					Name: "UI_CHALLENGES_MODTOWN_BIG4_NAME",
					ImageName:
						"Images/Challenges/profile_challenges/classics_location_normal.jpg",
					Description: "UI_CHALLENGES_MODTOWN_BIG4_DESC",
					Rewards: {
						MasteryXP: 4000
					},
					Drops: [],
					IsPlayable: true,
					IsLocked: false,
					HideProgression: false,
					CategoryName:
						"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
					Icon: "profile",
					LocationId: "LOCATION_PARENT_MODLANDIA",
					ParentLocationId: "LOCATION_PARENT_MODLANDIA",
					Type: "contract",
					DifficultyLevels: [],
					OrderIndex: 10000,
					XpModifier: {},
					RuntimeType: "Hit",
					Definition: {
						Constants: {
							RequiredChallenges: [
								"6d87e25e-2161-4f3f-a046-06c4b27945bb",
								"64292d66-6174-49c8-a634-03b9f69b367a",
								"7b27e8b6-c4d3-48a9-b288-0005244240f4",
								"2bc7565d-a171-463a-8461-a4bd7f2803fa"
							]
						},
						Context: {
							CompletedChallenges: []
						},
						ContextListeners: {
							CompletedChallenges: {
								comparand: "$.RequiredChallenges",
								type: "challengetree"
							}
						},
						Scope: "hit",
						States: {
							Start: {
								ChallengeCompleted: [
									{
										$pushunique: [
											"CompletedChallenges",
											"$Value.ChallengeId"
										]
									},
									{
										Condition: {
											$all: {
												"?": {
													$any: {
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														},
														in: "$.CompletedChallenges"
													}
												},
												in: "$.RequiredChallenges"
											}
										},
										Transition: "Success"
									}
								]
							}
						}
					},
					Tags: ["story", "hard", "classic"],
					InclusionData: {
						ContractIds: [
							"6b7459e0-7dd8-4ef4-9747-61458f9d7da9"
						]
					}
				}
			]
		}
	]

	for (const { group, challenges } of modtownChallenges) {
		controller.challengeService.registerGroup(
			group,
			"LOCATION_PARENT_MODLANDIA",
			"h3"
		)
		controller.challengeService.registerChallengeList(
			challenges,
			group.CategoryId,
			"LOCATION_PARENT_MODLANDIA",
			"h3"
		)
	}

	controller.masteryService.registerMasteryData({
		LocationId: "LOCATION_PARENT_MODLANDIA",
		GameVersions: ["h3"],
		MaxLevel: 10,
		XpPerLevel: 4500,
		HideProgression: false,
		Drops: [
			{
				Id: "STARTING_LOCATION_MODTOWN_HOUSE",
				Level: 2
			},
			{
				Id: "AGENCYPICKUP_MODTOWN_RECEPTION",
				Level: 3
			},
			{
				Id: "STARTING_LOCATION_MODTOWN_ALLEY",
				Level: 4
			},
			{
				Id: "TOKEN_OUTFIT_HERO_SUPER_SIDEKICK",
				Level: 5
			},
			{
				Id: "STARTING_LOCATION_MODTOWN_SERVER",
				Level: 6
			},
			{
				Id: "STARTING_LOCATION_MODTOWN_DJ",
				Level: 7
			},
			{
				Id: "STARTING_LOCATION_MODTOWN_TOWER",
				Level: 8
			},
			{
				Id: "AGENCYPICKUP_MODTOWN_TOWER",
				Level: 9
			},
			{
				Id: "TOKEN_OUTFIT_HERO_SUPER_TARGETMAN",
				Level: 10
			}
		]
	})
	controller.masteryService.rebuildDropIndexes("h3")

	controller.hooks.contributeCampaigns.tap(
		"HitmanCampaignDemoPlugin",
		(
			campaigns,
			genSingleMissionFunc,
			genSingleVideoFunc,
			gameVersion
		) => {
			const storyData = [
				genSingleMissionFunc(
					"f71db402-38ef-4af6-b35b-34eedf432c87",
					gameVersion
				),
				genSingleMissionFunc(
					"6b7459e0-7dd8-4ef4-9747-61458f9d7da9",
					gameVersion
				)
			]

			const campaignTemplate = {
				Type: "",
				BackgroundImage:
					"images/campaign_demo/campaign_demo_tile.jpg",
				Image: "",
				Name: "UI_HITMAN_CAMPAIGN_DEMO",
				Properties: {
					BackgroundImage:
						"images/campaign_demo/campaign_demo_tile.jpg"
				},
				StoryData: storyData
			}

			campaigns.push(campaignTemplate)
		}
	)

	controller.hooks.getNextCampaignMission.tap(
		"HitmanCampaignDemoPlayNextAdditions",
		(contractId, gameVersion) => {
			if (contractId !== "f71db402-38ef-4af6-b35b-34eedf432c87") {
				return
			}

			return {
				nextContractId: "6b7459e0-7dd8-4ef4-9747-61458f9d7da9",
				campaignDetails: {
					CampaignName: "UI_HITMAN_CAMPAIGN_DEMO",
					ParentCampaignName: null
				}
			}
		}
	)
	log(LogLevel.INFO, "Done loading HitmanCampaignDemo Plugin.")
}
