local _H={} do _H.LP=game:GetService("Players").LocalPlayer local pg=_H.LP:FindFirstChild("PlayerGui") or _H.LP:WaitForChild("PlayerGui",5) local par=pg _H.okh, _H.gh=pcall(function() return gethui and gethui() end) if _H.okh and _H.gh then par=_H.gh end local g=Instance.new("ScreenGui") g.Name="LScriptHK_boot" g.ResetOnSpawn=false g.DisplayOrder=9999 g.IgnoreGuiInset=true g.Parent=par local f=Instance.new("Frame") f.Size=UDim2.new(0,250,0,34) f.Position=UDim2.new(0,10,0,10) f.BackgroundColor3=Color3.fromRGB(0,0,0) f.BorderSizePixel=0 f.Parent=g local t=Instance.new("TextLabel") t.Size=UDim2.new(1,-12,1,0) t.Position=UDim2.new(0,6,0,0) t.BackgroundTransparency=1 t.TextColor3=Color3.fromRGB(90,255,120) t.Font=Enum.Font.GothamBold t.TextSize=13 t.Text="LScript HK boot ok" t.TextXAlignment=Enum.TextXAlignment.Left t.Parent=f _G.LHK_BOOT={g=g,t=t} end
_H.Players = game:GetService("Players")
_H.ReplicatedStorage = game:GetService("ReplicatedStorage")
_H.Events = _H.ReplicatedStorage:WaitForChild("GameEvents", 8) or _H.ReplicatedStorage
_H.UserInputService = game:GetService("UserInputService")
_H.TweenService = game:GetService("TweenService")
_H.RunService = game:GetService("RunService")
_H.CollectionService = game:GetService("CollectionService")
_H.HttpService = game:GetService("HttpService")
_H.player = _H.Players.LocalPlayer
_H.SCRIPT_ICON = "rbxassetid://83138511505938"
_H.SCRIPT_TITLE = "LScript HK"
_H.SCRIPT_SUB = "by rip_Lee"
_H.Lists = {}
_H.Lists.SeedShop = {
	"Carrot", "Strawberry", "Blueberry", "Buttercup", "Tomato", "Corn", "Daffodil",
	"Watermelon", "Pumpkin", "Apple", "Bamboo", "Coconut", "Cactus", "Dragon Fruit",
	"Mango", "Grape", "Mushroom", "Pepper", "Cacao", "Sunflower", "Beanstalk",
	"Ember Lily", "Sugar Apple", "Burning Bud", "Giant Pinecone", "Elder Strawberry",
	"Romanesco", "Crimson Thorn", "Zebrazinkle", "Octobloom", "Alien Apple", "Peppermint Delight",
	"Slushy Snowdrop",
}
_H.Lists.GearShop = {
	"Watering Can", "Basic Sprinkler", "Advanced Sprinkler", "Godly Sprinkler",
	"Master Sprinkler", "Grandmaster Sprinkler", "Trowel", "Recall Wrench",
	"Medium Toy", "Pet Name Reroller", "Pet Lead", "Medium Treat", "Magnifying Glass",
	"Cleaning Spray", "Cleansing Pet Shard", "Favorite Tool", "Harvest Tool",
	"Friendship Pot", "Levelup Lollipop", "Trading Ticket",
}
_H.Lists.EggShop = {
	"Common Egg", "Uncommon Egg", "Rare Egg", "Legendary Egg", "Mythical Egg",
	"Bug Egg", "Jungle Egg",
}
_H.Lists.EventShop = {
	"Festive Carrot", "Santa's Boot", "Merry Mistletoe", "Pinepuff", "Cocoa Bush",
	"Peppermint Stick", "Jinglepine", "Frostspice", "Amrillylias", "Nutcracker Grove",
	"North Star", "Everfrost Antler", "Festive Wrapped Seed Pack",
}
_H.Lists.Craft = {
	"Mandrake Seed", "Evo Apple I Seed", "Evo Apple II Seed", "Evo Apple III Seed", "Evo Apple IV Seed",
	"Olive Seed", "Hollow Bamboo Seed", "Yarrow Seed", "Shadow Spine Seed", "Grand Volcania Seed",
	"Peace Lily Seed", "Aloe Vera Seed", "Guanabana Seed", "Crafters Seed Pack", "Manuka Flower Seed",
	"Dandelion Seed", "Lumira Seed", "Honeysuckle Seed", "Bee Balm Seed", "Nectar Thorn Seed",
	"Suncoil Seed", "Twisted Tangle Seed", "Veinpetal Seed", "Horsetail Seed", "Lingonberry Seed",
	"Amber Spine Seed", "Egg Melon Seed",
	"Lightning Rod", "Tanning Mirror", "Reclaimer", "Event Lantern", "Small Toy", "Small Treat",
	"Pet Pouch", "Silver Ingot Cosmetic", "Golden Ingot Cosmetic", "Silver Piggy", "Golden Piggy",
	"Chimera Stone", "Black Spotty Egg", "Shadow Cat",
	"Tropical Mist Sprinkler", "Berry Blusher Sprinkler", "Spice Spritzer Sprinkler",
	"Flower Froster Sprinkler", "Stalk Sprout Sprinkler", "Sweet Soaker Sprinkler",
	"Mutation Spray Pollinated", "Mutation Spray Glimmering", "Mutation Spray Chilled",
	"Mutation Spray Shocked", "Mutation Spray Choc", "Anti Bee Egg", "Pack Bee",
}
_H.Descs = {
	Lead = "Lead All Pet: equips the Lead tool from your Backpack, clicks it once so the selected pet follows you for 10 seconds, then unequips it right away and turns OFF — fast, so the whole 10 seconds go to the lead. Combo: pick a plant (or Pancake) in [ Plants ] [ Scan Farm ] in Place Sprinkler, press [ Teleport ] to go there, then turn Lead All Pet ON so the selected pets are led there. The pet list comes from the Farm, pick every pet you want to lead.",
	Pet = "Boost Pet Ability only",
	Sprinkler = "Place Sprinkler: puts the sprinkler you picked on the plant you picked. In Select Plants you choose the exact plant — when two or three plants have the same name they are listed as Corn #1, Corn #2 so the sprinkler goes to the one you picked. Pancake is pinned at the front of the list (optional): pick Pancake to put the sprinklers on your Pancake, then move the plants near it. Rows work in order: Basic Sprinkler 3, Advanced Sprinkler 3, Godly Sprinkler 2 means when you turn ON it places 1,2,3 of the first row, then 1,2,3 of the next row, then 1,2, with the Speed gap between each place. It turns OFF right after the last sprinkler is placed. Safety (?) is for manually placing a rarer sprinkler (Master / Grandmaster).",
	Boost = "Boost: growth/XP boost items o pet boost na itatlong ng sabay sa farm. Piliin kung anong boost ang gagamitin.",
	Shovel = "Shovel a Fruit — shovels fruits below the KG you set, ignores Favorite.",
	Sync = "Place Pet: unequips every pet on the Farm first, places every selected pet for a moment so the script can read their original cooldown, keeps only Triceratops on the Farm and waits until its cooldown drops to the Trice (s) number, then places the cat family from the highest cooldown to the lowest so all of them use their ability together. It turns OFF right after the last pet is placed — press the switch ON again to repeat the cycle. Turn AutoPlay ON to repeat automatically: after the ability fires it waits 7 seconds for the cooldown reset, then runs the whole cycle again. All numbers are in SECONDS: 60 = 1:00 (1 minute), 75 = 1:15, 120 = 2:00, 213 = 3:33. Trice (s) is editable - make it smaller if Triceratops fires too late, bigger if it fires too early. HighestCD (read-only) is the selected pet with the highest ability cooldown - it is placed first after Triceratops; tap the HighestCD box for the full explanation. LowestCD (read-only) is the selected pet with the lowest ability cooldown - it is placed last; tap the LowestCD box for the full explanation. The cooldowns are read once at the start of every run (all selected pets are placed on the Farm for a moment so the pet list shows their cooldown), then the script only uses a timer.",
}
_H.CONFIG_FILE = "LScriptHK.json"
_H.LEGACY_CONFIG_FILE = "PersonalScriptHub.json"
_H.DefaultConfig = {
	Auto = {
		buySpeed = 0.5,
		SeedShop = { pick = {}, buyAll = false, buySpeed = 0.5, buySelected = false },
		GearShop = { pick = {}, buyAll = false, buySpeed = 0.5, buySelected = false },
		EggShop = { pick = {}, buyAll = false, buySpeed = 0.5, buySelected = false },
		EventShop = { pick = {}, buyAll = false, buySpeed = 0.5, buySelected = false },
	},
	Event = {
		Present = { enabled = false },
		HollyWater = { enabled = false },
		CandyCane = { enabled = false },
	},
	FruitMethod = {
		Lead = { enabled = false, pick = {} },
		Pet = { enabled = false, pick = {} },
		Sprinkler = { enabled = false, item = "", count = 1, targetKind = "Tree", target = "", extra = {}, speed = 0.1 },
		Boost = { enabled = false, pick = {} },
		Shovel = { enabled = false, kg = 100, plants = {}, speed = 0.5 },
		Sync = { enabled = false, timeToSync = 60, triceWait = 75, autoPlay = false, pick = {} },
	},
	Pet = {
		mutation = { pet = {}, ageStepper = 60, lock50to60 = true, lock500 = true, enabled = false },
		autoFeed = false,
	},
	Craft = {
		names = {},
		extraNames = {},
		keepCraft = false,
		autoClaim = false,
		enabled = false,
	},
	Player = {
		noclip = false,
		noclipcam = false,
		walkspeed = 16,
		jumppower = 50,
		nofog = false,
		tweenSpeed = 80,
		tpDelay = 0.2,
		useTP = true,
		useTween = false,
		floatDist = 12,
		floatDelay = 0.15,
		antiAfk = true,
		fullbright = false,
		fov = 70,
		lowQuality = false,
	},
}
_H.deepCopy = function(t)
	if type(t) ~= "table" then return t end
	local out = {}
	for k, v in pairs(t) do
		if type(v) == "table" then out[k] = _H.deepCopy(v) else out[k] = v end
	end
	return out
end
_H.deepMerge = function(dst, src)
	for k, v in pairs(src) do
		if type(v) == "table" and type(dst[k]) == "table" and #v == 0 then
			_H.deepMerge(dst[k], v)
		elseif type(v) == "table" and type(dst[k]) == "table" then
			for i, iv in ipairs(v) do dst[k][i] = iv end
		else
			dst[k] = v
		end
	end
end
_H.Config = _H.deepCopy(_H.DefaultConfig)
_H.toPickList = function(v)
	if type(v) == "table" then
		local out = {}
		for _, x in ipairs(v) do
			if type(x) == "string" and x ~= "" then table.insert(out, x) end
		end
		return out
	end
	if type(v) == "string" and v ~= "" then return { v } end
	return {}
end
_H.migratePickLists = function()
	for _, k in ipairs({ "SeedShop", "GearShop", "EggShop", "EventShop" }) do
		local c = _H.Config.Auto[k]
		if type(c) == "table" then c.pick = _H.toPickList(c.pick) end
	end
	for _, k in ipairs({ "Lead", "Pet", "Boost", "Sync" }) do
		local c = _H.Config.FruitMethod[k]
		if type(c) == "table" then c.pick = _H.toPickList(c.pick) end
	end
	_H.Config.FruitMethod.Shovel.plants = _H.toPickList(_H.Config.FruitMethod.Shovel.plants)
	if type(_H.Config.Pet) == "table" and type(_H.Config.Pet.mutation) == "table" then
		_H.Config.Pet.mutation.pet = _H.toPickList(_H.Config.Pet.mutation.pet)
	end
end
_H.loadConfig = function()
	local raw = nil
	local ok, r1 = pcall(function() return readfile(_H.CONFIG_FILE) end)
	if ok and type(r1) == "string" and #r1 > 0 then raw = r1 end
	if not raw then
		local okL, r2 = pcall(function() return readfile(_H.LEGACY_CONFIG_FILE) end)
		if okL and type(r2) == "string" and #r2 > 0 then raw = r2 end
	end
	if raw then
		local ok2, data = pcall(function() return _H.HttpService:JSONDecode(raw) end)
		if ok2 and type(data) == "table" then
			_H.deepMerge(_H.Config, data)
			_H.migratePickLists()
			return true
		end
	end
	return false
end
_H.saveConfig = function()
	local ok, encoded = pcall(function() return _H.HttpService:JSONEncode(_H.Config) end)
	if not ok then
		print("[hub] save encode error: " .. tostring(encoded))
		return false
	end
	local ok2, err = pcall(function() writefile(_H.CONFIG_FILE, encoded) end)
	if not ok2 then
		print("[hub] save error (executor walang writefile?): " .. tostring(err))
		return false
	end
	return true
end
_H.loadConfig()
if type(_H.Config.Auto) ~= "table" then _H.Config.Auto = {} end
do
	local sp = tonumber(_H.Config.Auto.buySpeed)
	if sp == nil then sp = 0.5 end
	if sp < 0.01 then sp = 0.01 end
	_H.Config.Auto.buySpeed = sp
	for _, k in ipairs({ "SeedShop", "GearShop", "EggShop", "EventShop" }) do
		if type(_H.Config.Auto[k]) ~= "table" then _H.Config.Auto[k] = {} end
		_H.Config.Auto[k].buySpeed = sp
	end
end
_H.Normal = { walk = 16, jump = 50 }
task.spawn(function()
	local ok = pcall(function()
		local ch = _H.player.Character or _H.player.CharacterAdded:Wait()
		local hum = ch:WaitForChild("Humanoid", 15)
		if hum then
			local savedW = tonumber(_H.Config.Player and _H.Config.Player.normalWalk)
			if savedW and savedW > 0 then
				_H.Normal.walk = savedW
			else
				_H.Normal.walk = hum.WalkSpeed
				if _H.Config.Player then _H.Config.Player.normalWalk = _H.Normal.walk end
			end
			if hum.UseJumpPower then
				_H.Normal.jump = tonumber(hum.JumpPower) or 50
			else
				local g = workspace.Gravity
				if g <= 0 then g = 196.2 end
				_H.Normal.jump = math.sqrt(math.max(0, 2 * g * (tonumber(hum.JumpHeight) or 0)))
			end
			print((("[hub] normal detected: walkspeed=%s jumppower=%s"):format(tostring(_H.Normal.walk), tostring(_H.Normal.jump))))
		end
	end)
	if not ok then print("[hub] hindi na-detect normal stats, 16/50 ang default") end
end)
_H.Theme = {
	bg = Color3.fromRGB(13, 15, 24),
	panel = Color3.fromRGB(21, 25, 38),
	panel2 = Color3.fromRGB(30, 36, 54),
	panel3 = Color3.fromRGB(40, 48, 70),
	stroke = Color3.fromRGB(56, 66, 94),
	accent = Color3.fromRGB(92, 232, 150),
	accent2 = Color3.fromRGB(255, 200, 72),
	accent3 = Color3.fromRGB(120, 170, 255),
	red = Color3.fromRGB(245, 96, 96),
	text = Color3.fromRGB(238, 242, 252),
	dim = Color3.fromRGB(152, 162, 190),
	dark = Color3.fromRGB(9, 11, 18),
}
_H.new = function(class, props, children)
	local inst = Instance.new(class)
	local parent = nil
	if props then
		for k, v in pairs(props) do
			if k == "Parent" then parent = v else inst[k] = v end
		end
	end
	if children then
		for _, c in ipairs(children) do
			c.Parent = inst
		end
	end
	if parent then inst.Parent = parent end
	return inst
end
_H.addCorner = function(inst, r)
	return _H.new("UICorner", { CornerRadius = UDim.new(0, r), Parent = inst })
end
_H.addStroke = function(inst, color, thickness, trans)
	return _H.new("UIStroke", {
		Color = color or _H.Theme.stroke,
		Thickness = thickness or 1,
		Transparency = trans or 0,
		ApplyStrokeMode = Enum.ApplyStrokeMode.Border,
		Parent = inst,
	})
end
_H.addPadding = function(inst, top, right, bottom, left)
	return _H.new("UIPadding", {
		PaddingTop = UDim.new(0, top or 0),
		PaddingRight = UDim.new(0, right or 0),
		PaddingBottom = UDim.new(0, bottom or 0),
		PaddingLeft = UDim.new(0, left or 0),
		Parent = inst,
	})
end
_H.addGradient = function(inst, c1, c2, rot)
	return _H.new("UIGradient", { Color = ColorSequence.new(c1, c2), Rotation = rot or 90, Parent = inst })
end
_H.fmt = function(n)
	local n2 = tonumber(n)
	if not n2 then return "?" end
	if n2 == math.floor(n2) then return tostring(math.floor(n2)) end
	return tostring(math.floor(n2 * 100 + 0.5) / 100)
end
_H.getGuiParent = function()
	if gethui then
		local ok, h = pcall(gethui)
		if ok and h then return h end
	end
	local ok2, cg = pcall(function() return game:GetService("CoreGui") end)
	if ok2 and cg then return cg end
	return _H.player:WaitForChild("PlayerGui")
end
_H.guiParent = _H.getGuiParent()
for _, nm in ipairs({ "LScriptHK", "PersonalScriptHub" }) do
	_H.oldHub = _H.guiParent:FindFirstChild(nm)
	if _H.oldHub then _H.oldHub:Destroy() end
end
_H.screen = _H.new("ScreenGui", {
	Name = "LScriptHK",
	ResetOnSpawn = false,
	IgnoreGuiInset = true,
	DisplayOrder = 999,
	ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
	Parent = _H.guiParent,
})
_H.statusLabel = nil
_H.setStatus = function(msg)
	print("[hub] " .. tostring(msg))
	if _H.statusLabel then _H.statusLabel.Text = tostring(msg) end
end
_H.dropdownLayer = nil
_H.closeDropdown = function()
	if _H.dropdownLayer then
		_H.dropdownLayer:Destroy()
		_H.dropdownLayer = nil
	end
end
_H.splash = _H.new("Frame", {
	Name = "Splash",
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = _H.Theme.dark,
	BorderSizePixel = 0,
	ZIndex = 300,
	Active = true,
	Parent = _H.screen,
})
_H.addGradient(_H.splash, Color3.fromRGB(18, 22, 36), Color3.fromRGB(5, 7, 12), 90)
_H.sCenter = _H.new("Frame", {
	Size = UDim2.new(0, 280, 0, 340),
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	BackgroundTransparency = 1,
	Parent = _H.splash,
})
_H.sGlow = _H.new("Frame", {
	Size = UDim2.new(0, 200, 0, 200),
	Position = UDim2.new(0.5, 0, 0, 0),
	AnchorPoint = Vector2.new(0.5, 0),
	BackgroundColor3 = _H.Theme.accent,
	BackgroundTransparency = 0.86,
	BorderSizePixel = 0,
	Parent = _H.sCenter,
})
_H.addCorner(_H.sGlow, 48)
_H.sGlow2 = _H.new("Frame", {
	Size = UDim2.new(0, 232, 0, 232),
	Position = UDim2.new(0.5, 0, 0, -16),
	AnchorPoint = Vector2.new(0.5, 0),
	BackgroundColor3 = _H.Theme.accent2,
	BackgroundTransparency = 0.93,
	BorderSizePixel = 0,
	Parent = _H.sCenter,
})
_H.addCorner(_H.sGlow2, 60)
_H.sIcon = _H.new("ImageLabel", {
	Size = UDim2.new(0, 152, 0, 152),
	Position = UDim2.new(0.5, 0, 0, 22),
	AnchorPoint = Vector2.new(0.5, 0),
	Image = _H.SCRIPT_ICON,
	BackgroundColor3 = _H.Theme.panel,
	ScaleType = Enum.ScaleType.Crop,
	BorderSizePixel = 0,
	ZIndex = 301,
	Parent = _H.sCenter,
})
_H.addCorner(_H.sIcon, 30)
_H.addStroke(_H.sIcon, _H.Theme.accent, 2)
_H.sTitle = _H.new("TextLabel", {
	Size = UDim2.new(1, 0, 0, 30),
	Position = UDim2.new(0, 0, 0, 190),
	BackgroundTransparency = 1,
	Font = Enum.Font.GothamBlack,
	TextSize = 24,
	TextColor3 = _H.Theme.text,
	Text = _H.SCRIPT_TITLE,
	ZIndex = 301,
	Parent = _H.sCenter,
})
_H.sSub = _H.new("TextLabel", {
	Size = UDim2.new(1, 0, 0, 18),
	Position = UDim2.new(0, 0, 0, 222),
	BackgroundTransparency = 1,
	Font = Enum.Font.Gotham,
	TextSize = 12,
	TextColor3 = _H.Theme.dim,
	Text = _H.SCRIPT_SUB,
	ZIndex = 301,
	Parent = _H.sCenter,
})
_H.sBarBg = _H.new("Frame", {
	Size = UDim2.new(0, 190, 0, 6),
	Position = UDim2.new(0.5, 0, 0, 262),
	AnchorPoint = Vector2.new(0.5, 0),
	BackgroundColor3 = _H.Theme.panel2,
	BorderSizePixel = 0,
	ClipsDescendants = true,
	ZIndex = 301,
	Parent = _H.sCenter,
})
_H.addCorner(_H.sBarBg, 3)
_H.sBarFill = _H.new("Frame", {
	Size = UDim2.new(0, 0, 1, 0),
	BackgroundColor3 = _H.Theme.accent,
	BorderSizePixel = 0,
	ZIndex = 302,
	Parent = _H.sBarBg,
})
_H.addCorner(_H.sBarFill, 3)
_H.addGradient(_H.sBarFill, _H.Theme.accent, _H.Theme.accent2, 0)
_H.sHint = _H.new("TextLabel", {
	Size = UDim2.new(1, 0, 0, 16),
	Position = UDim2.new(0, 0, 0, 282),
	BackgroundTransparency = 1,
	Font = Enum.Font.Gotham,
	TextSize = 11,
	TextColor3 = _H.Theme.dim,
	Text = "loading...  saglit lang",
	ZIndex = 301,
	Parent = _H.sCenter,
})
_H.WIN_W, _H.WIN_H = 600, 400
_H.win = _H.new("Frame", {
	Name = "Window",
	Size = UDim2.new(0, _H.WIN_W, 0, _H.WIN_H),
	Position = UDim2.new(0.5, 0, 0.5, 0),
	AnchorPoint = Vector2.new(0.5, 0.5),
	BackgroundColor3 = _H.Theme.bg,
	BorderSizePixel = 0,
	ClipsDescendants = true,
	Visible = false,
	Parent = _H.screen,
})
_H.addCorner(_H.win, 16)
_H.addStroke(_H.win, _H.Theme.stroke, 1.5)
_H.addGradient(_H.win, Color3.fromRGB(18, 22, 36), Color3.fromRGB(10, 12, 20), 90)
_H.winScale = _H.new("UIScale", { Scale = 1, Parent = _H.win })
_H.targetScale = 1
_H.updateScale = function()
	local cam = workspace.CurrentCamera
	local vp = cam and cam.ViewportSize or Vector2.new(1280, 720)
	_H.targetScale = math.clamp(math.min((vp.X * 0.96) / _H.WIN_W, (vp.Y * 0.9) / _H.WIN_H), 0.55, 1.2)
	_H.winScale.Scale = _H.targetScale
end
_H.updateScale()
if workspace.CurrentCamera then
	workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(_H.updateScale)
end
_H.header = _H.new("Frame", {
	Name = "Header",
	Size = UDim2.new(1, 0, 0, 52),
	BackgroundTransparency = 1,
	Active = true,
	Parent = _H.win,
})
_H.hIcon = _H.new("ImageLabel", {
	Size = UDim2.new(0, 36, 0, 36),
	Position = UDim2.new(0, 14, 0, 9),
	Image = _H.SCRIPT_ICON,
	BackgroundColor3 = _H.Theme.panel,
	ScaleType = Enum.ScaleType.Crop,
	BorderSizePixel = 0,
	Parent = _H.header,
})
_H.addCorner(_H.hIcon, 10)
_H.addStroke(_H.hIcon, _H.Theme.accent, 1.5)
_H.hTitle = _H.new("TextLabel", {
	Size = UDim2.new(0, 240, 0, 20),
	Position = UDim2.new(0, 58, 0, 8),
	BackgroundTransparency = 1,
	Font = Enum.Font.GothamBlack,
	TextSize = 16,
	TextColor3 = _H.Theme.text,
	Text = _H.SCRIPT_TITLE,
	TextXAlignment = Enum.TextXAlignment.Left,
	Parent = _H.header,
})
_H.hSub = _H.new("TextLabel", {
	Size = UDim2.new(0, 260, 0, 16),
	Position = UDim2.new(0, 58, 0, 28),
	BackgroundTransparency = 1,
	Font = Enum.Font.Gotham,
	TextSize = 11,
	TextColor3 = _H.Theme.dim,
	Text = "by rip_Lee  ·  grow a garden",
	TextXAlignment = Enum.TextXAlignment.Left,
	Parent = _H.header,
})
_H.headerBtn = function(text, xoff, tint)
	local b = _H.new("TextButton", {
		Size = UDim2.new(0, 32, 0, 30),
		Position = UDim2.new(1, xoff, 0, 11),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = true,
		Text = text,
		Font = Enum.Font.GothamBlack,
		TextSize = 14,
		TextColor3 = tint or _H.Theme.text,
		Parent = _H.header,
	})
	_H.addCorner(b, 9)
	return b
end
_H.btnMin = _H.headerBtn("—", -86)
_H.btnClose = _H.headerBtn("X", -46, _H.Theme.red)
_H.minBtn = _H.new("TextButton", {
	Name = "RestorePill",
	Size = UDim2.new(0, 54, 0, 54),
	Position = UDim2.new(0, 14, 0.5, -27),
	BackgroundColor3 = _H.Theme.panel2,
	BorderSizePixel = 0,
	AutoButtonColor = true,
	Visible = false,
	Text = "",
	ZIndex = 60,
	Parent = _H.screen,
})
_H.addCorner(_H.minBtn, 27)
_H.addStroke(_H.minBtn, _H.Theme.accent, 1.5)
_H.minIcon = _H.new("ImageLabel", {
	Size = UDim2.new(0, 44, 0, 44),
	Position = UDim2.new(0.5, 0, 0.5, 0),
	AnchorPoint = Vector2.new(0.5, 0.5),
	Image = _H.SCRIPT_ICON,
	BackgroundColor3 = _H.Theme.panel,
	ScaleType = Enum.ScaleType.Crop,
	BorderSizePixel = 0,
	ZIndex = 61,
	Parent = _H.minBtn,
})
_H.addCorner(_H.minIcon, 22)
_H.closeConfirm = _H.new("Frame", {
	Name = "CloseConfirm",
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = Color3.fromRGB(0, 0, 0),
	BackgroundTransparency = 0.45,
	BorderSizePixel = 0,
	Visible = false,
	Active = true,
	ZIndex = 500,
	Parent = _H.screen,
})
_H.ccBox = _H.new("Frame", {
	Name = "Box",
	Size = UDim2.new(0, 270, 0, 116),
	Position = UDim2.fromScale(0.5, 0.5),
	AnchorPoint = Vector2.new(0.5, 0.5),
	BackgroundColor3 = _H.Theme.panel,
	BorderSizePixel = 0,
	ZIndex = 501,
	Parent = _H.closeConfirm,
})
_H.addCorner(_H.ccBox, 12)
_H.addStroke(_H.ccBox, _H.Theme.accent, 1.5)
_H.new("TextLabel", {
	Size = UDim2.new(1, -24, 0, 40),
	Position = UDim2.new(0, 12, 0, 16),
	BackgroundTransparency = 1,
	Font = Enum.Font.GothamBold,
	TextSize = 16,
	TextColor3 = _H.Theme.text,
	Text = "Close Gui?",
	ZIndex = 502,
	Parent = _H.ccBox,
})
_H.ccBtn = function(text, xoff, bg, fg)
	local b = _H.new("TextButton", {
		Size = UDim2.new(0, 104, 0, 34),
		Position = UDim2.new(0.5, xoff, 1, -22),
		AnchorPoint = Vector2.new(0.5, 0.5),
		BackgroundColor3 = bg,
		BorderSizePixel = 0,
		AutoButtonColor = true,
		Text = text,
		Font = Enum.Font.GothamBold,
		TextSize = 14,
		TextColor3 = fg,
		ZIndex = 502,
		Parent = _H.ccBox,
	})
	_H.addCorner(b, 8)
	return b
end
_H.btnNo = _H.ccBtn("No", -60, _H.Theme.panel2, _H.Theme.text)
_H.btnYes = _H.ccBtn("Yes", 60, _H.Theme.red, Color3.fromRGB(255, 255, 255))
_H.setCloseConfirm = function(v)
	if v then _H.closeDropdown() end
	_H.closeConfirm.Visible = v and true or false
end
_H.minimize = function()
	_H.closeDropdown()
	_H.setCloseConfirm(false)
	_H.win.Visible = false
	_H.minBtn.Visible = true
end
_H.restore = function()
	_H.closeDropdown()
	_H.setCloseConfirm(false)
	local cam = workspace.CurrentCamera
	local vp = cam and cam.ViewportSize or Vector2.new(1280, 720)
	local maxX = vp.X / 2 - 40
	local maxY = vp.Y / 2 - 30
	local p = _H.win.Position
	local nx = math.clamp(p.X.Offset, -maxX, maxX)
	local ny = math.clamp(p.Y.Offset, -maxY, maxY)
	_H.win.Position = UDim2.new(0.5, nx, 0.5, ny)
	_H.winCur = Vector2.new(nx, ny)
	_H.winTarget = Vector2.new(nx, ny)
	_H.win.Visible = true
	_H.minBtn.Visible = false
	_H.winScale.Scale = _H.targetScale * 0.94
	_H.TweenService:Create(_H.winScale, TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = _H.targetScale }):Play()
end
_H.btnMin.MouseButton1Click:Connect(_H.minimize)
_H.btnNo.MouseButton1Click:Connect(function() _H.setCloseConfirm(false) end)
_H.btnYes.MouseButton1Click:Connect(function()
	_H.setCloseConfirm(false)
	_H.saveConfig()
	print("[hub] sarado — execute ulit yung script para bumalik")
	_H.screen:Destroy()
end)
_H.btnClose.MouseButton1Click:Connect(function() _H.setCloseConfirm(true) end)
_H.pillDragging, _H.pillMoved = false, false
_H.pillStart, _H.pillBase = Vector2.new(0, 0), Vector2.new(0, 0)
_H.pillTarget, _H.pillCur = Vector2.new(0, 0), Vector2.new(0, 0)
_H.pillAnim, _H.winAnim = false, false
_H.winTarget, _H.winCur = Vector2.new(0, 0), Vector2.new(0, 0)
_H.viewport = function()
	local cam = workspace.CurrentCamera
	return (cam and cam.ViewportSize) or Vector2.new(1280, 720)
end
_H.minBtn.InputBegan:Connect(function(input)
	if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
		_H.pillDragging = true
		_H.pillMoved = false
		_H.pillStart = Vector2.new(input.Position.X, input.Position.Y)
		local vp = _H.viewport()
		local pp = _H.minBtn.Position
		local base = Vector2.new(pp.X.Scale * vp.X + pp.X.Offset, pp.Y.Scale * vp.Y + pp.Y.Offset)
		_H.pillBase = base
		_H.pillTarget = base
		_H.pillCur = base
		_H.pillAnim = true
	end
end)
_H.UserInputService.InputChanged:Connect(function(input)
	if not _H.pillDragging then return end
	if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
		local d = Vector2.new(input.Position.X - _H.pillStart.X, input.Position.Y - _H.pillStart.Y)
		if d.Magnitude > 6 then _H.pillMoved = true end
		if _H.pillMoved then
			local vp = _H.viewport()
			_H.pillTarget = Vector2.new(
				math.clamp(_H.pillBase.X + d.X, 0, math.max(0, vp.X - 54)),
				math.clamp(_H.pillBase.Y + d.Y, 0, math.max(0, vp.Y - 54))
			)
		end
	end
end)
_H.UserInputService.InputEnded:Connect(function(input)
	if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
		_H.pillDragging = false
	end
end)
_H.minBtn.MouseButton1Click:Connect(function()
	if _H.pillMoved then
		_H.pillMoved = false
		return
	end
	_H.restore()
end)
_H.winDragActive = false
_H.makeDraggable = function(handle)
	local dragging = false
	local startMouse, startPos = nil, nil
	handle.InputBegan:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			dragging = true
			_H.winDragActive = true
			startMouse = Vector2.new(input.Position.X, input.Position.Y)
			local p = _H.win.Position
			startPos = Vector2.new(p.X.Offset, p.Y.Offset)
			_H.winTarget = startPos
			_H.winCur = startPos
			_H.winAnim = true
		end
	end)
	_H.UserInputService.InputChanged:Connect(function(input)
		if not dragging then return end
		if input.UserInputType ~= Enum.UserInputType.MouseMovement and input.UserInputType ~= Enum.UserInputType.Touch then return end
		local now = Vector2.new(input.Position.X, input.Position.Y)
		local d = (now - startMouse) / math.max(0.01, _H.winScale.Scale)
		local vp = _H.viewport()
		local maxX = vp.X / 2 - 40
		local maxY = vp.Y / 2 - 30
		_H.winTarget = Vector2.new(
			math.clamp(startPos.X + d.X, -maxX, maxX),
			math.clamp(startPos.Y + d.Y, -maxY, maxY)
		)
	end)
	_H.UserInputService.InputEnded:Connect(function(input)
		if dragging and (input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch) then
			dragging = false
			_H.winDragActive = false
		end
	end)
end
_H.RunService.RenderStepped:Connect(function(dt)
	local k = math.clamp(dt * 26, 0, 1)
	if _H.pillAnim then
		_H.pillCur = _H.pillCur:Lerp(_H.pillTarget, k)
		if (_H.pillTarget - _H.pillCur).Magnitude < 0.3 then
			_H.pillCur = _H.pillTarget
			if not _H.pillDragging then _H.pillAnim = false end
		end
		_H.minBtn.Position = UDim2.new(0, _H.pillCur.X, 0, _H.pillCur.Y)
	end
	if _H.winAnim then
		_H.winCur = _H.winCur:Lerp(_H.winTarget, k)
		if (_H.winTarget - _H.winCur).Magnitude < 0.3 then
			_H.winCur = _H.winTarget
			if not _H.winDragActive then _H.winAnim = false end
		end
		_H.win.Position = UDim2.new(0.5, _H.winCur.X, 0.5, _H.winCur.Y)
	end
end)
_H.makeDraggable(_H.header)
_H.TABS = {
	{ key = "Auto", label = "Auto", w = 70 },
	{ key = "Event", label = "Event", w = 76 },
	{ key = "FruitMethod", label = "FruitMethod", w = 118 },
	{ key = "Pet", label = "Pet", w = 62 },
	{ key = "Craft", label = "Craft", w = 70 },
	{ key = "Player", label = "Player", w = 78 },
}
_H.tabBar = _H.new("Frame", {
	Name = "TabBar",
	Size = UDim2.new(1, 0, 0, 34),
	Position = UDim2.new(0, 14, 0, 54),
	BackgroundTransparency = 1,
	Parent = _H.win,
})
_H.tabScroll = _H.new("ScrollingFrame", {
	Size = UDim2.new(1, 0, 1, 0),
	BackgroundTransparency = 1,
	BorderSizePixel = 0,
	ScrollBarThickness = 0,
	CanvasSize = UDim2.new(0, 0, 0, 0),
	AutomaticCanvasSize = Enum.AutomaticSize.X,
	ScrollingDirection = Enum.ScrollingDirection.X,
	ClipsDescendants = true,
	Parent = _H.tabBar,
})
_H.new("UIListLayout", {
	FillDirection = Enum.FillDirection.Horizontal,
	Padding = UDim.new(0, 6),
	SortOrder = Enum.SortOrder.LayoutOrder,
	Parent = _H.tabScroll,
})
_H.tabBtns = {}
for i, t in ipairs(_H.TABS) do
	local b = _H.new("TextButton", {
		Size = UDim2.new(0, t.w, 1, 0),
		LayoutOrder = i,
		BackgroundColor3 = _H.Theme.panel,
		BorderSizePixel = 0,
		AutoButtonColor = true,
		Text = t.label,
		Font = Enum.Font.GothamBold,
		TextSize = 12,
		TextColor3 = _H.Theme.dim,
		Parent = _H.tabScroll,
	})
	_H.addCorner(b, 10)
	_H.addStroke(b, _H.Theme.stroke, 1)
	_H.tabBtns[t.key] = b
end
_H.content = _H.new("Frame", {
	Name = "Content",
	Size = UDim2.new(1, -28, 1, -144),
	Position = UDim2.new(0, 14, 0, 94),
	BackgroundTransparency = 1,
	Parent = _H.win,
})
_H.pages = {}
_H.makePage = function(key)
	local pg = _H.new("ScrollingFrame", {
		Name = "Page_" .. key,
		Size = UDim2.new(1, 0, 1, 0),
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		ScrollBarThickness = 4,
		ScrollBarImageColor3 = _H.Theme.stroke,
		CanvasSize = UDim2.new(0, 0, 0, 0),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		ScrollingDirection = Enum.ScrollingDirection.Y,
		Visible = false,
		Parent = _H.content,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, Parent = pg })
	_H.addPadding(pg, 0, 8, 8, 0)
	_H.pages[key] = pg
	return pg
end
_H.showTab = function(key)
	for k, b in pairs(_H.tabBtns) do
		local active = (k == key)
		b.BackgroundColor3 = active and _H.Theme.accent or _H.Theme.panel
		b.TextColor3 = active and _H.Theme.dark or _H.Theme.dim
		b.UIStroke.Color = active and _H.Theme.accent or _H.Theme.stroke
	end
	for k, p in pairs(_H.pages) do
		local on = (k == key)
		p.Visible = on
		if not on then p.Position = UDim2.new(0, 0, 0, 0) end
	end
	local pg = _H.pages[key]
	if pg and _H.screen and pg.Parent then
		pg.Position = UDim2.new(0, 0, 0, 14)
		_H.TweenService:Create(pg, TweenInfo.new(0.22, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Position = UDim2.new(0, 0, 0, 0) }):Play()
	end
	_H.closeDropdown()
end
for i, t in ipairs(_H.TABS) do
	_H.tabBtns[t.key].MouseButton1Click:Connect(function() _H.showTab(t.key) end)
end
_H.revealed = false
_H.reveal = function()
	if _H.revealed then return end
	_H.revealed = true
	if _H.splash then
		local sp = _H.splash
		_H.splash = nil
		sp:Destroy()
	end
	_H.win.Visible = true
	_H.winScale.Scale = _H.targetScale * 0.86
	_H.TweenService:Create(_H.winScale, TweenInfo.new(0.22, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = _H.targetScale }):Play()
	_H.showTab("Auto")
end
_H.barTween = _H.TweenService:Create(_H.sBarFill, TweenInfo.new(1.6, Enum.EasingStyle.Quad, Enum.EasingDirection.InOut), { Size = UDim2.new(1, 0, 1, 0) })
_H.barTween.Completed:Connect(_H.reveal)
_H.barTween:Play()
task.delay(5, _H.reveal)
_H.makeCard = function(parent, title, desc, order)
	local c = _H.new("Frame", {
		Name = "Card_" .. tostring(title),
		BackgroundColor3 = _H.Theme.panel,
		BorderSizePixel = 0,
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = order or 0,
		Parent = parent,
	})
	_H.addCorner(c, 12)
	_H.addStroke(c, _H.Theme.stroke, 1)
	_H.addPadding(c, 10, 12, 12, 12)
	_H.new("UIListLayout", { Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder, Parent = c })
	_H.new("TextLabel", {
		Size = UDim2.new(1, 0, 0, 18),
		LayoutOrder = 1,
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 15,
		TextColor3 = _H.Theme.text,
		Text = title,
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = c,
	})
	if desc and desc ~= "" then
		_H.new("TextLabel", {
			Size = UDim2.new(1, 0, 0, 0),
			AutomaticSize = Enum.AutomaticSize.Y,
			LayoutOrder = 2,
			BackgroundTransparency = 1,
			Font = Enum.Font.Gotham,
			TextSize = 12,
			TextColor3 = _H.Theme.dim,
			Text = desc,
			TextWrapped = true,
			TextXAlignment = Enum.TextXAlignment.Left,
			Parent = c,
		})
	end
	local body = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Parent = c,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, Parent = body })
	return body, c
end
_H.makeRow = function(parent, order, height)
	local r = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, height or 32),
		BackgroundTransparency = 1,
		LayoutOrder = order or 0,
		Parent = parent,
	})
	_H.new("UIListLayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		Padding = UDim.new(0, 8),
		VerticalAlignment = Enum.VerticalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = r,
	})
	return r
end
_H.makeCaption = function(parent, text, order)
	return _H.new("TextLabel", {
		Size = UDim2.new(0, 82, 0, 28),
		LayoutOrder = order or 0,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 12,
		TextColor3 = _H.Theme.dim,
		Text = text,
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = parent,
	})
end
_H.makeButton = function(parent, text, width, color, onClick, order)
	local b = _H.new("TextButton", {
		Size = UDim2.new(0, width or 110, 0, 30),
		LayoutOrder = order or 0,
		BackgroundColor3 = color or _H.Theme.accent,
		BorderSizePixel = 0,
		AutoButtonColor = true,
		Text = text,
		Font = Enum.Font.GothamBold,
		TextSize = 12,
		TextColor3 = _H.Theme.dark,
		Parent = parent,
	})
	_H.addCorner(b, 8)
	b.MouseButton1Click:Connect(function()
		local ok, err = pcall(onClick)
		if not ok then
			print("[hub] button error: " .. tostring(err))
			_H.setStatus("error: " .. tostring(err))
		end
	end)
	return b
end
_H.makeToggle = function(parent, text, get, set, order)
	local r = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 28),
		LayoutOrder = order or 0,
		BackgroundTransparency = 1,
		Parent = parent,
	})
	_H.new("TextLabel", {
		Size = UDim2.new(1, -56, 1, 0),
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 13,
		TextColor3 = _H.Theme.text,
		Text = text,
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = r,
	})
	local sw = _H.new("TextButton", {
		Size = UDim2.new(0, 46, 0, 24),
		Position = UDim2.new(1, -46, 0.5, -12),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = false,
		Text = "",
		Parent = r,
	})
	_H.addCorner(sw, 12)
	local knob = _H.new("Frame", {
		Size = UDim2.new(0, 18, 0, 18),
		Position = UDim2.new(0, 3, 0.5, -9),
		BackgroundColor3 = _H.Theme.text,
		BorderSizePixel = 0,
		Parent = sw,
	})
	_H.addCorner(knob, 9)
	local state = get() and true or false
	local function paint(on)
		_H.TweenService:Create(sw, TweenInfo.new(0.15), { BackgroundColor3 = on and _H.Theme.accent or _H.Theme.panel2 }):Play()
		_H.TweenService:Create(knob, TweenInfo.new(0.15), { Position = on and UDim2.new(1, -21, 0.5, -9) or UDim2.new(0, 3, 0.5, -9) }):Play()
		if _H.Lists.TogglePaints then _H.Lists.TogglePaints[text] = function(v) state = v and true or false paint(state) end end
	end
	paint(state)
	sw.MouseButton1Click:Connect(function()
		state = not state
		set(state)
		paint(state)
		_H.saveConfig()
		print("[hub] toggle " .. text .. " = " .. tostring(state))
	end)
	return r
end
_H.openList = function(anchor, options, onPick, opts)
	opts = opts or {}
	_H.closeDropdown()
	if not options or #options == 0 then
		_H.setStatus("walang options")
		return
	end
	local abs = anchor.AbsolutePosition
	local asz = anchor.AbsoluteSize
	local cam = workspace.CurrentCamera
	local vp = cam and cam.ViewportSize or Vector2.new(1280, 720)
	_H.dropdownLayer = _H.new("Frame", {
		Name = "DropdownLayer",
		Size = UDim2.fromScale(1, 1),
		BackgroundTransparency = 1,
		ZIndex = 450,
		Parent = _H.screen,
	})
	local blocker = _H.new("TextButton", {
		Size = UDim2.fromScale(1, 1),
		BackgroundTransparency = 1,
		Text = "",
		AutoButtonColor = false,
		ZIndex = 450,
		Parent = _H.dropdownLayer,
	})
	blocker.MouseButton1Click:Connect(_H.closeDropdown)
	local rowH = 28
	local searchH = opts.search and 34 or 0
	local w = math.max(asz.X, 190) / math.max(0.5, _H.winScale.Scale)
	local totalH = math.min(#options * rowH + searchH + 10, 220)
	local px = math.clamp(abs.X, 4, math.max(4, vp.X - w - 4))
	local py = abs.Y + asz.Y + 2
	if py + totalH > vp.Y - 4 then py = math.max(4, abs.Y - totalH - 2) end
	local panel = _H.new("Frame", {
		Size = UDim2.new(0, w, 0, totalH),
		Position = UDim2.new(0, px, 0, py),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		ClipsDescendants = true,
		ZIndex = 451,
		Parent = _H.dropdownLayer,
	})
	_H.addCorner(panel, 10)
	_H.addStroke(panel, _H.Theme.accent, 1.2)
	local searchBox
	if opts.search then
		searchBox = _H.new("TextBox", {
			Size = UDim2.new(1, -12, 0, 26),
			Position = UDim2.new(0, 6, 0, 5),
			BackgroundColor3 = _H.Theme.panel,
			BorderSizePixel = 0,
			Font = Enum.Font.Gotham,
			TextSize = 12,
			TextColor3 = _H.Theme.text,
			PlaceholderText = "search...",
			PlaceholderColor3 = _H.Theme.dim,
			Text = "",
			ClearTextOnFocus = false,
			ZIndex = 454,
			Parent = panel,
		})
		_H.addCorner(searchBox, 7)
		_H.addPadding(searchBox, 0, 6, 0, 6)
	end
	local list = _H.new("ScrollingFrame", {
		Size = UDim2.new(1, 0, 1, -(searchH + 4)),
		Position = UDim2.new(0, 0, 0, searchH + 2),
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		ScrollBarThickness = 3,
		ScrollBarImageColor3 = _H.Theme.stroke,
		CanvasSize = UDim2.new(0, 0, 0, 0),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		ScrollingDirection = Enum.ScrollingDirection.Y,
		ZIndex = 453,
		Parent = panel,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 2), SortOrder = Enum.SortOrder.LayoutOrder, Parent = list })
	local function build(q)
		for _, c in ipairs(list:GetChildren()) do
			if c:IsA("TextButton") then c:Destroy() end
		end
		local ql = q and string.lower(q) or ""
		local n = 0
		for _, opt in ipairs(options) do
			local otext = tostring(opt)
			local shown = opts.labelOf and tostring(opts.labelOf(opt)) or otext
			if ql == "" or string.find(string.lower(shown), ql, 1, true) or string.find(string.lower(otext), ql, 1, true) then
				n = n + 1
				local isSel = opts.selected and opts.selected[otext]
				local rb = _H.new("TextButton", {
					Size = UDim2.new(1, -6, 0, rowH - 2),
					LayoutOrder = n,
					BackgroundColor3 = isSel and _H.Theme.panel3 or _H.Theme.panel2,
					BorderSizePixel = 0,
					AutoButtonColor = true,
					Text = (isSel and "✓  " or "") .. shown,
					Font = Enum.Font.GothamMedium,
					TextSize = 12,
					TextColor3 = isSel and _H.Theme.accent or _H.Theme.text,
					TextXAlignment = Enum.TextXAlignment.Left,
					ZIndex = 454,
					Parent = list,
				})
				_H.addCorner(rb, 6)
				_H.addPadding(rb, 0, 8, 0, 8)
				rb.MouseButton1Click:Connect(function()
					local keep = onPick(opt)
					if keep == true and opts.multi then
						build(searchBox and searchBox.Text or "")
					else
						_H.closeDropdown()
					end
				end)
			end
		end
	end
	build("")
	if searchBox then
		searchBox:GetPropertyChangedSignal("Text"):Connect(function()
			build(searchBox.Text)
		end)
	end
end
_H.makeSelect = function(parent, o)
	local width = o.width or 180
	local holder = _H.new("Frame", {
		BackgroundTransparency = 1,
		Size = UDim2.new(0, width, 0, 30),
		LayoutOrder = o.order or 0,
		Parent = parent,
	})
	local btn = _H.new("TextButton", {
		Size = UDim2.new(1, 0, 1, 0),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = true,
		Text = "",
		Parent = holder,
	})
	_H.addCorner(btn, 8)
	_H.addStroke(btn, _H.Theme.stroke, 1)
	local chevL = o.chevronLeft and true or false
	local noChev = o.noChevron and true or false
	local txt = _H.new("TextLabel", {
		Size = UDim2.new(1, noChev and -20 or (chevL and -32 or -28), 1, 0),
		Position = noChev and UDim2.new(0, 10, 0, 0) or (chevL and UDim2.new(0, 24, 0, 0) or UDim2.new(0, 10, 0, 0)),
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamMedium,
		TextSize = 12,
		TextColor3 = _H.Theme.text,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextTruncate = Enum.TextTruncate.AtEnd,
		Text = "",
		Parent = btn,
	})
	if not noChev then
		_H.new("TextLabel", {
			Size = UDim2.new(0, 18, 1, 0),
			Position = chevL and UDim2.new(0, 5, 0, 0) or UDim2.new(1, -22, 0, 0),
			BackgroundTransparency = 1,
			Font = Enum.Font.GothamBold,
			TextSize = 12,
			TextColor3 = _H.Theme.dim,
			Text = "v",
			Parent = btn,
		})
	end
	local function refresh()
		local v = o.get()
		if v == nil or v == "" then
			txt.Text = o.placeholder or "select..."
			txt.TextColor3 = _H.Theme.dim
		else
			txt.Text = tostring(v)
			txt.TextColor3 = _H.Theme.text
		end
	end
	refresh()
	btn.MouseButton1Click:Connect(function()
		if _H.dropdownLayer then _H.closeDropdown() return end
		local opts = o.options
		if type(opts) == "function" then opts = opts() end
		_H.openList(btn, opts, function(pick)
			o.set(pick)
			refresh()
			_H.saveConfig()
			_H.setStatus((o.label or "select") .. " = " .. tostring(pick))
			if o.onChange then pcall(o.onChange, pick) end
		end, { search = o.search })
	end)
	return holder, refresh
end
_H.makeMultiSelect = function(parent, o)
	local width = o.width or 180
	local holder = _H.new("Frame", {
		BackgroundTransparency = 1,
		Size = UDim2.new(0, width, 0, 30),
		LayoutOrder = o.order or 0,
		Parent = parent,
	})
	local btn = _H.new("TextButton", {
		Size = UDim2.new(1, 0, 1, 0),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = true,
		Text = "",
		Parent = holder,
	})
	_H.addCorner(btn, 8)
	_H.addStroke(btn, _H.Theme.stroke, 1)
	local txt = _H.new("TextLabel", {
		Size = UDim2.new(1, -28, 1, 0),
		Position = UDim2.new(0, 10, 0, 0),
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamMedium,
		TextSize = 12,
		TextColor3 = _H.Theme.text,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextTruncate = Enum.TextTruncate.AtEnd,
		Text = "",
		Parent = btn,
	})
	_H.new("TextLabel", {
		Size = UDim2.new(0, 18, 1, 0),
		Position = UDim2.new(1, -22, 0, 0),
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 12,
		TextColor3 = _H.Theme.dim,
		Text = "v",
		Parent = btn,
	})
	local function disp(n)
		if o.labelOf then
			local okD, v = pcall(o.labelOf, n)
			if okD and v ~= nil then return tostring(v) end
		end
		return tostring(n)
	end
	local function refresh()
		local list = o.get() or {}
		if #list == 0 then
			txt.Text = o.placeholder or "select..."
			txt.TextColor3 = _H.Theme.dim
		else
			local parts = {}
			for _, n in ipairs(list) do table.insert(parts, disp(n)) end
			txt.Text = table.concat(parts, ",")
			txt.TextColor3 = _H.Theme.text
		end
	end
	refresh()
	btn.MouseButton1Click:Connect(function()
		if _H.dropdownLayer then _H.closeDropdown() return end
		local opts = o.options
		if type(opts) == "function" then opts = opts() end
		local live = {}
		for _, n in ipairs(o.get() or {}) do live[n] = true end
		_H.openList(btn, opts, function(pick)
			if live[pick] then live[pick] = nil else live[pick] = true end
			local out = {}
			for _, n in ipairs(opts) do
				if live[n] and not table.find(out, n) then table.insert(out, n) end
			end
			for n, v in pairs(live) do
				if v and not table.find(out, n) then table.insert(out, n) end
			end
			o.set(out)
			refresh()
			_H.saveConfig()
			if o.onChange then pcall(o.onChange, out) end
			return true
		end, { search = true, multi = true, selected = live, labelOf = o.labelOf })
	end)
	return holder, refresh
end
_H.makeStepper = function(parent, minV, maxV, startV, step, onChange, order)
	local holder = _H.new("Frame", {
		BackgroundTransparency = 1,
		Size = UDim2.new(0, 108, 0, 30),
		LayoutOrder = order or 0,
		Parent = parent,
	})
	local value = math.clamp(tonumber(startV) or minV, minV, maxV)
	local minus = _H.new("TextButton", {
		Size = UDim2.new(0, 28, 0, 28),
		Position = UDim2.new(0, 0, 0, 1),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = true,
		Text = "-",
		Font = Enum.Font.GothamBlack,
		TextSize = 16,
		TextColor3 = _H.Theme.text,
		Parent = holder,
	})
	_H.addCorner(minus, 14)
	_H.addStroke(minus, _H.Theme.stroke, 1)
	local valLbl = _H.new("TextLabel", {
		Size = UDim2.new(0, 44, 0, 30),
		Position = UDim2.new(0, 32, 0, 0),
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 14,
		TextColor3 = _H.Theme.text,
		Text = tostring(value),
		Parent = holder,
	})
	local plus = _H.new("TextButton", {
		Size = UDim2.new(0, 28, 0, 28),
		Position = UDim2.new(0, 80, 0, 1),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = true,
		Text = "+",
		Font = Enum.Font.GothamBlack,
		TextSize = 16,
		TextColor3 = _H.Theme.text,
		Parent = holder,
	})
	_H.addCorner(plus, 14)
	_H.addStroke(plus, _H.Theme.stroke, 1)
	local function setV(v)
		value = math.clamp(v, minV, maxV)
		valLbl.Text = tostring(value)
		if onChange then onChange(value) end
		_H.saveConfig()
	end
	minus.MouseButton1Click:Connect(function() setV(value - (step or 1)) end)
	plus.MouseButton1Click:Connect(function() setV(value + (step or 1)) end)
	return holder, function() return value end, setV
end
_H.numFromText = function(txt)
	local t = tostring(txt or "")
	local mm, ss = string.match(t, "(%d+)%s*:%s*(%d+)")
	if mm then return tonumber(mm) * 60 + tonumber(ss) end
	local m1 = string.match(t, "(%d+)%s*[mM]%s*(%d+)")
	if m1 then return tonumber(m1) * 60 + tonumber(string.match(t, "(%d+)%s*[mM]%s*(%d+)")) end
	local n = string.match(t, "%-?%d+%.?%d*")
	if n then return tonumber(n) end
	return nil
end
_H.makeInput = function(parent, width, get, set, order, numeric)
	local box = _H.new("TextBox", {
		Size = UDim2.new(0, width or 80, 0, 30),
		LayoutOrder = order or 0,
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		Font = Enum.Font.GothamMedium,
		TextSize = 13,
		TextColor3 = _H.Theme.text,
		PlaceholderText = numeric and "number" or "type...",
		PlaceholderColor3 = _H.Theme.dim,
		Text = tostring(get() or ""),
		ClearTextOnFocus = (numeric and true or false),
		TextEditable = true,
		Selectable = true,
		Active = true,
		TextXAlignment = Enum.TextXAlignment.Center,
		Parent = parent,
	})
	_H.addCorner(box, 8)
	_H.addStroke(box, _H.Theme.stroke, 1)
	_H.addPadding(box, 0, 8, 0, 8)
	box.FocusLost:Connect(function()
		if numeric then
			local n = _H.numFromText(box.Text)
			if n == nil then
				box.Text = tostring(get() or "")
				_H.setStatus("number lang dito")
				return
			end
			set(n)
			local shown = get()
			box.Text = (shown ~= nil) and _H.fmt(shown) or _H.fmt(n)
		else
			set(box.Text)
		end
		_H.saveConfig()
		_H.setStatus("saved: " .. box.Text)
	end)
	return box
end
_H.makeSlider = function(parent, minV, maxV, startV, step, width, onChange, order)
	local holder = _H.new("Frame", {
		BackgroundTransparency = 1,
		Size = UDim2.new(0, width or 150, 0, 26),
		LayoutOrder = order or 0,
		Active = true,
		Parent = parent,
	})
	local track = _H.new("Frame", {
		Size = UDim2.new(1, -8, 0, 6),
		Position = UDim2.new(0, 4, 0.5, -3),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		Parent = holder,
	})
	_H.addCorner(track, 3)
	local fill = _H.new("Frame", {
		Size = UDim2.new(0, 0, 1, 0),
		BackgroundColor3 = _H.Theme.accent,
		BorderSizePixel = 0,
		Parent = track,
	})
	_H.addCorner(fill, 3)
	local knob = _H.new("Frame", {
		Size = UDim2.new(0, 16, 0, 16),
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.new(0, 0, 0.5, 0),
		BackgroundColor3 = _H.Theme.text,
		BorderSizePixel = 0,
		ZIndex = 2,
		Parent = holder,
	})
	_H.addCorner(knob, 8)
	local value = tonumber(startV) or minV
	local function apply(v, fire)
		value = math.clamp(v, minV, maxV)
		local a = (value - minV) / math.max(0.0001, maxV - minV)
		fill.Size = UDim2.new(a, 0, 1, 0)
		knob.Position = UDim2.new(a, 0, 0.5, 0)
		if fire and onChange then onChange(value) end
	end
	apply(value, false)
	local dragging = false
	local function fromX(x)
		local left = track.AbsolutePosition.X
		local w = math.max(1, track.AbsoluteSize.X)
		local a = math.clamp((x - left) / w, 0, 1)
		local v = minV + a * (maxV - minV)
		if step and step > 0 then
			v = math.floor(v / step + 0.5) * step
		end
		apply(v, true)
	end
	holder.InputBegan:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			dragging = true
			fromX(input.Position.X)
		end
	end)
	_H.UserInputService.InputChanged:Connect(function(input)
		if not dragging then return end
		if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
			fromX(input.Position.X)
		end
	end)
	_H.UserInputService.InputEnded:Connect(function(input)
		if dragging and (input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch) then
			dragging = false
			_H.saveConfig()
		end
	end)
	return holder, function() return value end
end
_H.autoPage = _H.makePage("Auto")
_H.autoLabel = function(parent, text, order, font, size, color)
	return _H.new("TextLabel", {
		Size = UDim2.new(0, 0, 1, 0),
		AutomaticSize = Enum.AutomaticSize.X,
		LayoutOrder = order or 0,
		BackgroundTransparency = 1,
		Font = font or Enum.Font.Gotham,
		TextSize = size or 13,
		TextColor3 = color or _H.Theme.text,
		Text = text,
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = parent,
	})
end
_H.autoSwitch = function(parent, text, get, set, order, onChange)
	local r = _H.new("Frame", {
		Size = UDim2.new(0, 0, 0, 28),
		AutomaticSize = Enum.AutomaticSize.X,
		LayoutOrder = order or 0,
		BackgroundTransparency = 1,
		Parent = parent,
	})
	_H.new("UIListLayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		Padding = UDim.new(0, 6),
		VerticalAlignment = Enum.VerticalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = r,
	})
	_H.autoLabel(r, text, 1, Enum.Font.Gotham, 13, _H.Theme.text)
	local sw = _H.new("TextButton", {
		Size = UDim2.new(0, 46, 0, 24),
		LayoutOrder = 2,
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = false,
		Text = "",
		Parent = r,
	})
	_H.addCorner(sw, 12)
	local knob = _H.new("Frame", {
		Size = UDim2.new(0, 18, 0, 18),
		Position = UDim2.new(0, 3, 0.5, -9),
		BackgroundColor3 = _H.Theme.text,
		BorderSizePixel = 0,
		Parent = sw,
	})
	_H.addCorner(knob, 9)
	local state = get() and true or false
	local function paint(on)
		_H.TweenService:Create(sw, TweenInfo.new(0.15), { BackgroundColor3 = on and _H.Theme.accent or _H.Theme.panel2 }):Play()
		_H.TweenService:Create(knob, TweenInfo.new(0.15), { Position = on and UDim2.new(1, -21, 0.5, -9) or UDim2.new(0, 3, 0.5, -9) }):Play()
	end
	paint(state)
	local function apply(on, fire)
		state = on and true or false
		set(state)
		paint(state)
		_H.saveConfig()
		if fire and onChange then pcall(onChange, state) end
	end
	sw.MouseButton1Click:Connect(function()
		apply(not state, true)
		print("[hub] toggle " .. text .. " = " .. tostring(state))
	end)
	return r, function(on) apply(on, false) end
end
_H.autoSpeedBoxes = {}
_H.buildShopCard = function(key, title, options, order)
	local cfg = _H.Config.Auto[key]
	local c = _H.new("Frame", {
		Name = "Card_" .. tostring(title),
		BackgroundColor3 = _H.Theme.panel,
		BorderSizePixel = 0,
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = order or 0,
		Parent = _H.autoPage,
	})
	_H.addCorner(c, 12)
	_H.addStroke(c, _H.Theme.stroke, 1)
	_H.addPadding(c, 10, 12, 12, 12)
	_H.new("UIListLayout", { Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder, Parent = c })
	local head = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 30),
		BackgroundTransparency = 1,
		LayoutOrder = 1,
		Parent = c,
	})
	local leftHead = _H.new("Frame", {
		Size = UDim2.new(0, 0, 1, 0),
		AutomaticSize = Enum.AutomaticSize.X,
		BackgroundTransparency = 1,
		Parent = head,
	})
	_H.new("UIListLayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		Padding = UDim.new(0, 12),
		VerticalAlignment = Enum.VerticalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = leftHead,
	})
	_H.autoLabel(leftHead, title, 1, Enum.Font.GothamBold, 15, _H.Theme.text)
	_H.autoSwitch(leftHead, "BuyAll", function() return cfg.buyAll end, function(v) cfg.buyAll = v end, 2)
	local speedRow = _H.new("Frame", {
		Size = UDim2.new(0, 0, 0, 30),
		AutomaticSize = Enum.AutomaticSize.X,
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, 0, 0.5, 0),
		BackgroundTransparency = 1,
		Parent = head,
	})
	_H.new("UIListLayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		Padding = UDim.new(0, 6),
		VerticalAlignment = Enum.VerticalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = speedRow,
	})
	_H.autoLabel(speedRow, "BuySpeed", 1, Enum.Font.Gotham, 12, _H.Theme.dim)
	local speedBox
	speedBox = _H.makeInput(speedRow, 56, function() return _H.Config.Auto.buySpeed end, function(v)
		local n = math.max(0.01, tonumber(v) or 0.5)
		_H.Config.Auto.buySpeed = n
		for _, k in ipairs({ "SeedShop", "GearShop", "EggShop", "EventShop" }) do
			if type(_H.Config.Auto[k]) == "table" then _H.Config.Auto[k].buySpeed = n end
		end
		for _, b in ipairs(_H.autoSpeedBoxes) do
			if b ~= speedBox and b and b.Parent then b.Text = tostring(n) end
		end
	end, 2, true)
	table.insert(_H.autoSpeedBoxes, speedBox)
	_H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 44),
		BackgroundTransparency = 1,
		LayoutOrder = 2,
		Parent = c,
	})
	local body = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Parent = c,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, Parent = body })
	local r = _H.makeRow(body, 1, 32)
	r:FindFirstChildOfClass("UIListLayout").Padding = UDim.new(0, 14)
	_H.makeMultiSelect(r, {
		options = options,
		width = 240,
		label = key,
		placeholder = "Select Item",
		search = true,
		get = function() return cfg.pick end,
		set = function(v) cfg.pick = v end,
	})
	_H.autoSwitch(r, "BuySelectedItem", function() return cfg.buySelected end, function(v) cfg.buySelected = v end, 2)
end
_H.buildShopCard("SeedShop", "SeedShop", _H.Lists.SeedShop, 1)
_H.buildShopCard("GearShop", "GearShop", _H.Lists.GearShop, 2)
_H.buildShopCard("EggShop", "EggShop", _H.Lists.EggShop, 3)
_H.buildShopCard("EventShop", "EventShop", _H.Lists.EventShop, 4)
_H.evStub = function() return { FireServer = function() end } end
_H.evGet = function(n) local ok, v = pcall(function() return _H.Events:WaitForChild(n, 3) end) if ok and v then return v end return _H.evStub() end
_H.BuyEgg = _H.evGet("BuyPetEgg")
_H.BuyGear = _H.evGet("BuyGearStock")
_H.BuySeed = _H.evGet("BuySeedStock")
_H.buyDelay = function(cfg)
	local d = tonumber(_H.Config.Auto.buySpeed)
	if d == nil then d = tonumber(cfg and cfg.buySpeed) end
	if d == nil then d = 0.5 end
	if d < 0.01 then d = 0.01 end
	return d
end
do
	local cfg = _H.Config.Auto.EggShop
	local loopRunning = false
	_H.runEggLoop = function()
		if loopRunning then return end
		loopRunning = true
		task.spawn(function()
			while true do
				local c = _H.Config.Auto.EggShop
				local delay = _H.buyDelay(c)
				if c.buyAll then
					for _, item in ipairs(_H.Lists.EggShop) do
						if not _H.Config.Auto.EggShop.buyAll then break end
						_H.BuyEgg:FireServer(item)
						task.wait(delay)
					end
				elseif c.buySelected and type(c.pick) == "table" and #c.pick > 0 then
					for _, item in ipairs(c.pick) do
						if not _H.Config.Auto.EggShop.buySelected then break end
						_H.BuyEgg:FireServer(item)
						task.wait(delay)
					end
				else
					task.wait(0.25)
				end
			end
		end)
	end
	task.spawn(_H.runEggLoop)
end
do
	local loopRunning = false
	_H.runGearLoop = function()
		if loopRunning then return end
		loopRunning = true
		task.spawn(function()
			while true do
				local c = _H.Config.Auto.GearShop
				local delay = _H.buyDelay(c)
				if c.buyAll then
					for _, item in ipairs(_H.Lists.GearShop) do
						if not _H.Config.Auto.GearShop.buyAll then break end
						_H.BuyGear:FireServer(item)
						task.wait(delay)
					end
				elseif c.buySelected and type(c.pick) == "table" and #c.pick > 0 then
					for _, item in ipairs(c.pick) do
						if not _H.Config.Auto.GearShop.buySelected then break end
						_H.BuyGear:FireServer(item)
						task.wait(delay)
					end
				else
					task.wait(0.25)
				end
			end
		end)
	end
	task.spawn(_H.runGearLoop)
end
do
	local loopRunning = false
	_H.runSeedLoop = function()
		if loopRunning then return end
		loopRunning = true
		task.spawn(function()
			while true do
				local c = _H.Config.Auto.SeedShop
				local delay = _H.buyDelay(c)
				if c.buyAll then
					for _, seed in ipairs(_H.Lists.SeedShop) do
						if not _H.Config.Auto.SeedShop.buyAll then break end
						_H.BuySeed:FireServer("Shop", seed)
						task.wait(delay)
					end
				elseif c.buySelected and type(c.pick) == "table" and #c.pick > 0 then
					for _, seed in ipairs(c.pick) do
						if not _H.Config.Auto.SeedShop.buySelected then break end
						_H.BuySeed:FireServer("Shop", seed)
						task.wait(delay)
					end
				else
					task.wait(0.25)
				end
			end
		end)
	end
	task.spawn(_H.runSeedLoop)
end
_H.eventPage = _H.makePage("Event")
_H.EventItems = {
	{ key = "Present", title = "Present", desc = "Mga Present (regalo) sa Christmas event — auto open / auto collect habang naka ON." },
	{ key = "HollyWater", title = "Holly Water", desc = "Holly Water — auto collect / auto use sa event habang naka ON." },
	{ key = "CandyCane", title = "Candy Cane", desc = "Candy Cane — auto farm / auto collect sa event habang naka ON." },
}
for i, it in ipairs(_H.EventItems) do
	local cfg = _H.Config.Event[it.key]
	local body = _H.makeCard(_H.eventPage, it.title, it.desc, i)
	_H.makeToggle(body, ("%s AUTO"):format(it.title), function() return cfg.enabled end, function(v) cfg.enabled = v end, 1)
	local r = _H.makeRow(body, 2, 30)
	_H.makeButton(r, "RUN ONCE", 100, _H.Theme.accent2, function()
		_H.setStatus(("[stub] Event %s: run once — script wala pa"):format(it.title))
	end, 1)
	_H.new("TextLabel", {
		Size = UDim2.new(0, 230, 1, 0),
		LayoutOrder = 2,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 11,
		TextColor3 = _H.Theme.dim,
		Text = "wala pang script — GUI lang muna",
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = r,
	})
end
_H.farmCache = { tree = {}, pancake = {} }
_H.petInfoByUuid = function()
	local map = {}
	local pg = _H.player:FindFirstChild("PlayerGui")
	if not pg then return map end
	local root = pg:FindFirstChild("ActivePetUI") or pg
	local okD, desc = pcall(function() return root:GetDescendants() end)
	if not okD or not desc then return map end
	for _, d in ipairs(desc) do
		local uuid = string.match(tostring(d.Name), "^{(%x+%-%x+%-%x+%-%x+%-%x+)}$")
		if uuid and not map[uuid] then
			local info = { uuid = uuid }
			local okK, kids = pcall(function() return d:GetDescendants() end)
			if okK and kids then
				for _, c in ipairs(kids) do
					if c.ClassName == "TextLabel" then
						local cn = tostring(c.Name)
						local txt = tostring(c.Text or "")
						if cn == "PET_NAME" and info.name == nil and txt ~= "" then
							info.name = txt
						elseif cn == "PET_TYPE" and info.type == nil and txt ~= "" then
							info.type = txt
						elseif cn == "PET_AGE" and info.age == nil then
							local a = tonumber(string.match(txt, "(%d+%.?%d*)"))
							if a then info.age = a end
						end
					end
				end
			end
			map[uuid] = info
		end
	end
	return map
end
_H.looksLikeUuid = function(v)
	local t = tostring(v or "")
	return string.find(t, "^{?%x+%-%x+%-%x+%-%x+%-%x+}?$") ~= nil
end
_H.petLabel = function(info)
	local label = tostring(info.type or "")
	if label == "" or _H.looksLikeUuid(label) then label = "?" end
	return label
end
_H.petAgesFor = function(label)
	local out, info = {}, _H.petInfoByUuid()
	for _, p in pairs(info) do
		if _H.petLabel(p) == label and p.age ~= nil then table.insert(out, p.age) end
	end
	table.sort(out)
	return out
end
_H.scanPets = function()
	local info = _H.petInfoByUuid()
	local out = {}
	for _, p in pairs(info) do
		local label = _H.petLabel(p)
		if label ~= "?" then table.insert(out, label) end
	end
	table.sort(out)
	return out
end
_H.cleanPetPick = function(list)
	if type(list) ~= "table" then return {} end
	local valid, n = {}, 0
	local info = _H.petInfoByUuid()
	for _, p in pairs(info) do
		local lb = _H.petLabel(p)
		if lb ~= "?" then valid[lb] = true n = n + 1 end
	end
	if n == 0 then return list end
	local out = {}
	for _, v in ipairs(list) do
		if valid[v] and not table.find(out, v) then table.insert(out, v) end
	end
	return out
end
_H.farmPetEntriesCache = {}
_H.farmPetScanAt = -1
_H.farmPetLabel = function(info)
	local lb = _H.petLabel(info)
	if lb == "?" then return lb end
	local a = tonumber(info.age)
	if a then lb = lb .. " Age " .. tostring(math.floor(a + 0.5)) end
	return lb
end
_H.Lists.Own = {}
_H.Lists.Own.isOwnerValue = function(v)
	if v == nil then return false end
	local s = string.lower(tostring(v))
	if s == "" then return false end
	if s == string.lower(tostring(_H.player.Name)) then return true end
	if s == string.lower(tostring(_H.player.DisplayName)) then return true end
	if s == tostring(_H.player.UserId) then return true end
	if s == ("@" .. string.lower(tostring(_H.player.Name))) then return true end
	return false
end
_H.Lists.Own.attrOwnerIsMine = function(attrs)
	if type(attrs) ~= "table" then return true end
	for k, v in pairs(attrs) do
		if string.lower(tostring(k)) == "owner" then
			return _H.Lists.Own.isOwnerValue(v)
		end
	end
	return true
end
_H.Lists.Own.farmOwnerValue = function(farm)
	local ok, v = pcall(function() return farm.Data.Owner.Value end)
	if ok and v ~= nil then return v end
	ok, v = pcall(function() return farm:GetAttribute("Owner") end)
	if ok and v ~= nil then return v end
	ok, v = pcall(function() return farm:GetAttribute("OwnerId") end)
	if ok and v ~= nil then return v end
	ok, v = pcall(function() return farm:GetAttribute("UserId") end)
	if ok and v ~= nil then return v end
	ok, v = pcall(function()
		local attrs = farm:GetAttributes()
		for k, val in pairs(attrs) do
			local kl = string.lower(tostring(k))
			if string.find(kl, "owner", 1, true) or string.find(kl, "userid", 1, true) then
				return val
			end
		end
		return nil
	end)
	if ok and v ~= nil then return v end
	return nil
end
_H.Lists.Own.cache, _H.Lists.Own.cacheAt = nil, 0
_H.Lists.Own.farm = function()
	local main = workspace:FindFirstChild("Farm")
	if not main then _H.Lists.Own.cache = nil return nil end
	local now = os.clock()
	local alive = _H.Lists.Own.cache and (_H.Lists.Own.cache == main or _H.Lists.Own.cache.Parent == main)
	local ttl = _H.Lists.Own.cache and 1.5 or 4
	if alive and (now - _H.Lists.Own.cacheAt) < ttl then return _H.Lists.Own.cache end
	_H.Lists.Own.cacheAt = now
	if main:FindFirstChild("Important") then _H.Lists.Own.cache = main return _H.Lists.Own.cache end
	local farms = {}
	for _, f in ipairs(main:GetChildren()) do table.insert(farms, f) end
	local found = nil
	for _, farm in ipairs(farms) do
		if _H.Lists.Own.isOwnerValue(_H.Lists.Own.farmOwnerValue(farm)) then found = farm break end
	end
	if not found then
		for _, farm in ipairs(farms) do
			local hit = false
			pcall(function()
				for _, d in ipairs(farm:GetDescendants()) do
					local nm = string.lower(tostring(d.Name))
					if (nm == "owner" or nm == "ownerid" or nm == "userid" or nm == "playerid" or nm == "ownername") and d:IsA("ValueBase") then
						if _H.Lists.Own.isOwnerValue(d.Value) then hit = true break end
					end
				end
			end)
			if hit then found = farm break end
		end
	end
	if not found and #farms == 1 then found = farms[1] end
	if not found then
		local ch = _H.player.Character
		local root = ch and (ch:FindFirstChild("HumanoidRootPart") or ch:FindFirstChild("Head"))
		if root then
			local best, bestD = nil, math.huge
			for _, farm in ipairs(farms) do
				local okP, pos = pcall(function()
					if farm:IsA("Model") then return farm:GetPivot().Position end
					return nil
				end)
				if (not okP) or (not pos) then
					okP, pos = pcall(function()
						local imp = farm:FindFirstChild("Important", true)
						if imp and imp:IsA("Model") then return imp:GetPivot().Position end
						if imp and imp:IsA("BasePart") then return imp.Position end
						return nil
					end)
				end
				if okP and pos then
					local d = (pos - root.Position).Magnitude
					if d < bestD then bestD = d best = farm end
				end
			end
			if best then found = best end
		end
	end
	_H.Lists.Own.cache = found
	return _H.Lists.Own.cache
end
_H.Lists.Own.farms = function()
	local f = _H.Lists.Own.farm()
	if f then return { f } end
	return {}
end
_H.scanFarmPetEntries = function(force)
	local now = os.clock()
	if not force and (now - _H.farmPetScanAt) < 0.5 then return _H.farmPetEntriesCache end
	_H.farmPetScanAt = now
	local out, seen = {}, {}
	local info = _H.petInfoByUuid()
	local root = workspace:FindFirstChild("PetsPhysical")
	if root then
		for _, m in ipairs(root:GetChildren()) do
			local okA, attrs = pcall(function() return m:GetAttributes() end)
			local uuid = nil
			if okA and type(attrs) == "table" and _H.Lists.Own.attrOwnerIsMine(attrs) then
				for kk, v in pairs(attrs) do
					if string.lower(tostring(kk)) == "uuid" and type(v) == "string" then
						uuid = string.match(v, "(%x+%-%x+%-%x+%-%x+%-%x+)")
						break
					end
				end
			end
			if uuid then
				uuid = string.lower(uuid)
				local p = info[uuid]
				if p and p.type and not seen[uuid] then
					local lb = _H.farmPetLabel(p)
					if lb ~= "?" then
						seen[uuid] = true
						table.insert(out, { key = uuid, label = lb, species = _H.petLabel(p), age = p.age })
					end
				end
			end
		end
	end
	table.sort(out, function(a, b)
		if a.species ~= b.species then return a.species < b.species end
		return a.key < b.key
	end)
	local counts, n = {}, {}
	for _, e in ipairs(out) do counts[e.label] = (counts[e.label] or 0) + 1 end
	for _, e in ipairs(out) do
		if counts[e.label] > 1 then
			n[e.label] = (n[e.label] or 0) + 1
			e.label = e.label .. " #" .. tostring(n[e.label])
		end
	end
	_H.farmPetEntriesCache = out
	return out
end
_H.scanFarmPetKeys = function()
	local keys = {}
	for _, e in ipairs(_H.scanFarmPetEntries()) do table.insert(keys, e.key) end
	return keys
end
_H.farmPetLabelOf = function(key)
	for _, e in ipairs(_H.scanFarmPetEntries()) do
		if e.key == key then return e.label end
	end
	if _H.looksLikeUuid(tostring(key or "")) then return "?" end
	return tostring(key)
end
_H.cleanFarmPetPick = function(list)
	if type(list) ~= "table" then return {} end
	local entries = _H.scanFarmPetEntries()
	if #entries == 0 then return list end
	local valid, bySpecies, out = {}, {}, {}
	for _, e in ipairs(entries) do
		valid[e.key] = true
		bySpecies[e.species] = bySpecies[e.species] or {}
		table.insert(bySpecies[e.species], e.key)
	end
	for _, v in ipairs(list) do
		local low = string.lower(tostring(v))
		local bare = string.match(low, "^{(.-)}$") or low
		if valid[bare] then
			if not table.find(out, bare) then table.insert(out, bare) end
		elseif bySpecies[tostring(v)] then
			for _, k in ipairs(bySpecies[tostring(v)]) do
				if not table.find(out, k) then table.insert(out, k) end
			end
		end
	end
	return out
end
_H.sprinklerBaseName = function(tool)
	local raw = tostring(tool and tool.Name or "")
	local nm = string.gsub(raw, "%s*%b[]%s*$", "")
	nm = string.gsub(nm, "%s+[xX]%s*%d+%s*$", "")
	nm = string.gsub(nm, "^%s+", "")
	nm = string.gsub(nm, "%s+$", "")
	if nm == "" then nm = raw end
	return nm
end
_H.scanSprinklerTools = function(pred)
	local found, seen = {}, {}
	local containers = {}
	local bp = _H.player:FindFirstChildOfClass("Backpack")
	if bp then table.insert(containers, bp) end
	if _H.player.Character then table.insert(containers, _H.player.Character) end
	for _, c in ipairs(containers) do
		local okc, kids = pcall(function() return c:GetChildren() end)
		if okc and type(kids) == "table" then
			for _, d in ipairs(kids) do
				local okT, isTool = pcall(function() return d:IsA("Tool") end)
				if okT and isTool then
					local base = _H.sprinklerBaseName(d)
					local low = string.lower(base)
					if string.find(low, "sprinkler", 1, true) and (not pred or pred(low)) then
						if not seen[base] then
							seen[base] = true
							table.insert(found, base)
						end
					end
				end
			end
		end
	end
	table.sort(found)
	return found
end
_H.scanSprinklers = function()
	return _H.scanSprinklerTools(nil)
end
_H.scanSafetySprinklers = function()
	return _H.scanSprinklerTools(function(low)
		return string.find(low, "master sprinkler", 1, true) ~= nil
	end)
end
_H.scanFarm = function()
	local trees, pancakes, seen = {}, {}, {}
	local root = workspace:FindFirstChild("Farm") or workspace
	local count = 0
	for _, d in ipairs(root:GetDescendants()) do
		count = count + 1
		if count > 15000 then break end
		if d:IsA("Model") or d:IsA("BasePart") then
			local nm = tostring(d.Name)
			local low = string.lower(nm)
			if string.find(low, "pancake", 1, true) then
				if not seen["p_" .. nm] then
					seen["p_" .. nm] = true
					table.insert(pancakes, nm)
				end
			elseif string.find(low, "tree", 1, true) or string.find(low, "crop", 1, true) then
				if not (string.find(low, "stem", 1, true) or string.find(low, "plant", 1, true)) then
					if not seen["t_" .. nm] then
						seen["t_" .. nm] = true
						table.insert(trees, nm)
					end
				end
			end
		end
	end
	table.sort(trees)
	table.sort(pancakes)
	return trees, pancakes
end
_H.farmPlantCache = {}
_H.scanFarmPlants = function()
	local found, seen = {}, {}
	do
		for _, farm in ipairs(_H.Lists.Own.farms()) do
			local important = farm:FindFirstChild("Important")
			local important = farm:FindFirstChild("Important")
			local plants = important and important:FindFirstChild("Plants_Physical")
			if plants then
				for _, d in ipairs(plants:GetChildren()) do
					if d:IsA("Model") or d:IsA("BasePart") then
						local nm = tostring(d.Name)
						local low = string.lower(nm)
						if nm ~= "" and not seen[nm] and not string.find(low, "stem", 1, true) and not string.find(low, "can_plant", 1, true) then
							seen[nm] = true
							table.insert(found, nm)
						end
					end
				end
			end
		end
	end
	table.sort(found)
	_H.farmPlantCache = found
	return found
end
_H.farmPetCache = {}
_H.scanFarmPetsDetailed = function()
	local byLabel, order, perPet = {}, {}, {}
	local info = _H.petInfoByUuid()
	local root = workspace:FindFirstChild("PetsPhysical")
	if root then
		for _, m in ipairs(root:GetChildren()) do
			local okA, attrs = pcall(function() return m:GetAttributes() end)
			local uuid = nil
			if okA and type(attrs) == "table" and _H.Lists.Own.attrOwnerIsMine(attrs) then
				for kk, v in pairs(attrs) do
					if string.lower(tostring(kk)) == "uuid" and type(v) == "string" then
						uuid = string.match(v, "(%x+%-%x+%-%x+%-%x+%-%x+)")
						break
					end
				end
			end
			if uuid then
				local p = info[uuid]
				if p and p.type then
					local label = _H.petLabel(p)
					if label ~= "?" then
						local e = byLabel[label]
						if not e then
							e = { label = label, count = 0, uuid = uuid, type = p.type }
							byLabel[label] = e
							table.insert(order, label)
						end
						e.count = e.count + 1
						table.insert(perPet, label)
					end
				end
			end
		end
	end
	table.sort(order)
	table.sort(perPet)
	_H.farmPetCache = perPet
	return perPet, order, byLabel
end
_H.scanFarmPets = function()
	local labels = _H.scanFarmPetsDetailed()
	return labels
end
_H.inventoryPetCache = {}
_H.invAttrs = function(obj)
	local ok, a = pcall(function() return obj:GetAttributes() end)
	if ok and type(a) == "table" then return a end
	return {}
end
_H.invCleanLabel = function(v)
	if type(v) ~= "string" then return nil end
	local s = string.gsub(v, "^%s+", "")
	s = string.gsub(s, "%s+$", "")
	s = string.gsub(s, "%s*%b()%s*$", "")
	s = string.gsub(s, "%s+$", "")
	if s == "" or s == "?" or _H.looksLikeUuid(s) then return nil end
	if string.find(s, "%c") then return nil end
	return s
end
_H.invUuid = function(obj)
	local a = _H.invAttrs(obj)
	for k, v in pairs(a) do
		if type(v) == "string" then
			local u = string.match(v, "(%x+%-%x+%-%x+%-%x+%-%x+)")
			if u then return string.lower(u) end
		end
	end
	local u2 = string.match(tostring(obj.Name), "(%x+%-%x+%-%x+%-%x+%-%x+)")
	if u2 then return string.lower(u2) end
	return nil
end
_H.invSpeciesFromAttrs = function(obj)
	local a = _H.invAttrs(obj)
	for k, v in pairs(a) do
		local low = string.lower(tostring(k))
		if type(v) == "string" and (low == "pettype" or low == "pet_type" or low == "species" or string.find(low, "pettype", 1, true) or string.find(low, "species", 1, true)) then
			local lab = _H.invCleanLabel(v)
			if lab then return lab end
		end
	end
	return nil
end
_H.invSpeciesFromKids = function(obj)
	local ok, desc = pcall(function() return obj:GetDescendants() end)
	if not ok or type(desc) ~= "table" then return nil end
	local lim = math.min(#desc, 400)
	for i = 1, lim do
		local d = desc[i]
		local cn = d.ClassName
		if cn == "TextLabel" or cn == "StringValue" then
			local nm = string.lower(tostring(d.Name))
			if nm == "pet_type" or nm == "pettype" or nm == "species" then
				local val = (cn == "TextLabel") and d.Text or d.Value
				local lab = _H.invCleanLabel(val)
				if lab then return lab end
			end
		end
	end
	return nil
end
_H.invKnownFromGui = function()
	local known = {}
	local pg = _H.player:FindFirstChild("PlayerGui")
	if not pg then return known end
	local ok, desc = pcall(function() return pg:GetDescendants() end)
	if not ok or type(desc) ~= "table" then return known end
	local lim = math.min(#desc, 8000)
	for i = 1, lim do
		local d = desc[i]
		local cn = d.ClassName
		if cn == "TextLabel" or cn == "StringValue" then
			local nm = string.lower(tostring(d.Name))
			if nm == "pet_type" or nm == "pettype" or nm == "species" then
				local val = (cn == "TextLabel") and d.Text or d.Value
				local lab = _H.invCleanLabel(val)
				if lab then known[string.lower(lab)] = lab end
			end
		end
	end
	return known
end
_H.invPetAttr = function(obj)
	local m = {}
	local a = _H.invAttrs(obj)
	for k, v in pairs(a) do m[string.lower(tostring(k))] = v end
	return m
end
_H.invPetUuidOf = function(obj)
	local m = _H.invPetAttr(obj)
	local v = m["pet_uuid"] or m["petuuid"]
	if type(v) ~= "string" then
		local anyUuid = _H.invUuid(obj)
		return anyUuid
	end
	local u = string.match(v, "(%x+%-%x+%-%x+%-%x+%-%x+)")
	if u then return string.lower(u) end
	local s = string.gsub(string.lower(v), "[%s{}]", "")
	if s ~= "" then return s end
	return _H.invUuid(obj)
end
_H.invIsPetTool = function(obj)
	if not obj then return false end
	local okA, a = pcall(function() return obj:GetAttributes() end)
	if not okA or type(a) ~= "table" then return false end
	local hasUuid, itemType, petType = false, nil, nil
	for k, v in pairs(a) do
		local low = string.lower(tostring(k))
		if low == "pet_uuid" or low == "petuuid" then
			if type(v) == "string" and v ~= "" then hasUuid = true end
		elseif low == "itemtype" or low == "item_type" then
			itemType = string.lower(tostring(v))
		elseif low == "pettype" or low == "pet_type" then
			petType = string.lower(tostring(v))
		end
	end
	local isType = (itemType == "pet") or (petType == "pet")
	if hasUuid and (isType or obj:IsA("Tool")) then return true end
	return false
end
_H.invPetSpeciesOf = function(obj)
	local m = _H.invPetAttr(obj)
	for _, key in ipairs({ "petspecies", "species", "pettype", "pet_type", "petname", "pet_name" }) do
		local v = m[key]
		if type(v) == "string" then
			local low = string.lower(v)
			if low ~= "" and low ~= "pet" and not low:find("^%x+%-%x+%-%x+") then
				local lab = _H.invCleanLabel(v)
				if lab then return lab end
			end
		end
	end
	local nm = tostring(obj.Name or "")
	nm = string.gsub(nm, "%s*%[.-%]", "")
	nm = string.gsub(nm, "%s+x%d+$", "")
	nm = string.gsub(nm, "^%s+", "")
	nm = string.gsub(nm, "%s+$", "")
	if nm == "" or _H.looksLikeUuid(nm) then return nil end
	return nm
end
_H.scanInventoryPetsDetailed = function()
	local records, seenRec = {}, {}
	local labels, seenLabel = {}, {}
	local function addRecord(lab0, uuid, obj, source)
		local lab = _H.invCleanLabel(lab0)
		if not lab then return end
		local key = ((uuid and ("u:" .. uuid)) or ("o:" .. tostring(obj))) .. "|" .. string.lower(lab)
		if seenRec[key] then return end
		seenRec[key] = true
		table.insert(records, { label = lab, uuid = uuid, obj = obj, source = source })
		if not seenLabel[lab] then
			seenLabel[lab] = true
			table.insert(labels, lab)
		end
	end
	local function scanContainer(root, tag)
		if not root then return end
		local ok, kids = pcall(function() return root:GetChildren() end)
		if not ok or type(kids) ~= "table" then return end
		for _, d in ipairs(kids) do
			if (d:IsA("Tool") or d:IsA("Model")) and _H.invIsPetTool(d) then
				addRecord(_H.invPetSpeciesOf(d), _H.invPetUuidOf(d), d, tag)
			end
		end
	end
	local bp = nil
	local okbp, bpv = pcall(function() return _H.player:FindFirstChildOfClass("Backpack") end)
	if okbp then bp = bpv end
	scanContainer(bp, "Backpack")
	scanContainer(_H.player.Character, "Character")
	table.sort(labels)
	_H.inventoryPetCache = labels
	return labels, records
end
_H.scanInventoryPets = function()
	local labels = _H.scanInventoryPetsDetailed()
	return labels
end
_H.invPetEntriesCache = {}
_H.invPetScanAt = -1
_H.invPetAgeOf = function(obj)
	local nm = tostring(obj and obj.Name or "")
	local a = tonumber(string.match(nm, "%[Age%s*(%d+)%]"))
	if a then return a end
	local m = _H.invPetAttr(obj)
	for _, k in ipairs({ "age", "petage", "pet_age" }) do
		local v = tonumber(m[k])
		if v then return math.floor(v + 0.5) end
	end
	return nil
end
_H.scanInventoryPetEntries = function(force)
	local now = os.clock()
	if not force and (now - _H.invPetScanAt) < 0.5 then return _H.invPetEntriesCache end
	_H.invPetScanAt = now
	local _, records = _H.scanInventoryPetsDetailed()
	local out, seen = {}, {}
	for _, r in ipairs(records) do
		local u = r.uuid and string.lower(tostring(r.uuid)) or nil
		if u and not seen[u] then
			seen[u] = true
			local species = _H.invCleanLabel(r.label) or "?"
			local age = _H.invPetAgeOf(r.obj)
			local lab = species
			if age then lab = species .. " Age " .. tostring(age) end
			table.insert(out, { key = u, label = lab, species = species, age = age })
		end
	end
	table.sort(out, function(a, b)
		if a.species ~= b.species then return a.species < b.species end
		if (a.age or 0) ~= (b.age or 0) then return (a.age or 0) < (b.age or 0) end
		return a.key < b.key
	end)
	local counts, n = {}, {}
	for _, e in ipairs(out) do counts[e.label] = (counts[e.label] or 0) + 1 end
	for _, e in ipairs(out) do
		if counts[e.label] > 1 then
			n[e.label] = (n[e.label] or 0) + 1
			e.label = e.label .. " #" .. tostring(n[e.label])
		end
	end
	_H.invPetEntriesCache = out
	return out
end
_H.scanInventoryPetKeys = function()
	local keys = {}
	for _, e in ipairs(_H.scanInventoryPetEntries(true)) do table.insert(keys, e.key) end
	return keys
end
_H.invPetLabelOf = function(key)
	for _, e in ipairs(_H.scanInventoryPetEntries()) do
		if e.key == key then return e.label end
	end
	if _H.looksLikeUuid(tostring(key or "")) then return "?" end
	return tostring(key)
end
_H.cleanInventoryPetPick = function(list)
	if type(list) ~= "table" then return {} end
	local entries = _H.scanInventoryPetEntries()
	if #entries == 0 then return list end
	local valid, bySpecies, byLabel, out = {}, {}, {}, {}
	for _, e in ipairs(entries) do
		valid[e.key] = true
		bySpecies[e.species] = bySpecies[e.species] or {}
		table.insert(bySpecies[e.species], e.key)
		byLabel[e.label] = e.key
		byLabel[string.lower(e.label)] = e.key
		if e.age then byLabel[e.species .. " " .. tostring(e.age)] = e.key end
	end
	for _, v in ipairs(list) do
		local low = string.lower(tostring(v))
		local bare = string.match(low, "^{(.-)}$") or low
		if valid[bare] then
			if not table.find(out, bare) then table.insert(out, bare) end
		elseif byLabel[tostring(v)] or byLabel[low] then
			local bk = byLabel[tostring(v)] or byLabel[low]
			if not table.find(out, bk) then table.insert(out, bk) end
		elseif bySpecies[tostring(v)] then
			for _, k in ipairs(bySpecies[tostring(v)]) do
				if not table.find(out, k) then table.insert(out, k) end
			end
		end
	end
	return out
end
_H.fruitPage = _H.makePage("FruitMethod")
_H.findPancakeObject = function()
	local farms = _H.Lists.Own.farms()
	if #farms == 0 then return nil end
	for _, farm in ipairs(farms) do
		local imp = farm:FindFirstChild("Important")
		local cos = imp and imp:FindFirstChild("Cosmetic_Physical")
		if cos then
			for _, d in ipairs(cos:GetDescendants()) do
				if (d:IsA("Model") or d:IsA("BasePart")) and string.find(string.lower(tostring(d.Name)), "pancake", 1, true) then
					return d
				end
			end
		end
	end
	return nil
end
_H.pivotPosition = function(obj)
	if not obj then return nil end
	if obj:IsA("Model") then
		local ok, cf = pcall(function() return obj:GetPivot() end)
		if ok and cf then return cf.Position end
		local ok2, wp = pcall(function() return obj.WorldPivot.Position end)
		if ok2 and wp then return wp end
		return nil
	end
	if obj:IsA("BasePart") then return obj.Position end
	return nil
end
_H.findFloorUnder = function(pos)
	local filter = RaycastParams.new()
	filter.FilterType = Enum.RaycastFilterType.Exclude
	local ex = {}
	local ch = _H.player.Character
	if ch then table.insert(ex, ch) end
	local farmRoot = workspace:FindFirstChild("Farm")
	if farmRoot then
		for _, farm in ipairs(farmRoot:GetChildren()) do
			local imp = farm:FindFirstChild("Important")
			if imp then table.insert(ex, imp) end
		end
	end
	filter.FilterDescendantsInstances = ex
	local ok, hit = pcall(function()
		return workspace:Raycast(pos + Vector3.new(0, 150, 0), Vector3.new(0, -1000, 0), filter)
	end)
	if ok and hit then return hit.Position, hit.Instance end
	return nil
end
_H.Lists.Own.tp = function(pos, label)
	local char = _H.player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	if not root then _H.setStatus("TP: walang HumanoidRootPart") return false end
	if not pos then _H.setStatus("TP: walang target") return false end
	local floor = _H.findFloorUnder(pos)
	local base = floor or pos
	local dest = base + Vector3.new(0, 4, 0)
	if _H.Config.Player.noclip then
		_H.Lists.Own.noclipGraceUntil = os.clock() + 3
	end
	local okT = pcall(function()
		root.AssemblyLinearVelocity = Vector3.new(0, 0, 0)
		root.AssemblyAngularVelocity = Vector3.new(0, 0, 0)
		root.CFrame = CFrame.new(dest)
	end)
	if okT then
		_H.setStatus("TP: " .. tostring(label or "target") .. (floor and "" or " (walang sahig na nahanap)"))
	else
		_H.setStatus("TP failed")
	end
	if okT then
		task.spawn(function()
			task.wait(0.8)
			local c2 = _H.player.Character
			local r2 = c2 and c2:FindFirstChild("HumanoidRootPart")
			if r2 and r2.Position.Y < (base.Y - 12) then
				pcall(function()
					r2.AssemblyLinearVelocity = Vector3.new(0, 0, 0)
					r2.AssemblyAngularVelocity = Vector3.new(0, 0, 0)
					r2.CFrame = CFrame.new(dest)
				end)
				if _H.Config.Player.noclip then
					_H.Config.Player.noclip = false
					if _H.Lists.TogglePaints and _H.Lists.TogglePaints["Noclip"] then pcall(_H.Lists.TogglePaints["Noclip"], false) end
					_H.saveConfig()
				end
				_H.setStatus("TP: nahulog sa void — binalik sa " .. tostring(label or "target") .. " (noclip off)")
				print("[hub] TP fall guard: binalik sa " .. tostring(label or "target"))
			end
		end)
	end
	return okT
end
_H.Lists.Boost = { "Pet Boost", "Growth Boost", "Mutation Boost", "XP Boost" }
_H.fruitCard = function(title, desc, order, alwaysDesc)
	local c = _H.new("Frame", {
		Name = "Card_" .. tostring(title),
		BackgroundColor3 = _H.Theme.panel,
		BorderSizePixel = 0,
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = order or 0,
		Parent = _H.fruitPage,
	})
	_H.addCorner(c, 12)
	_H.addStroke(c, _H.Theme.stroke, 1)
	_H.addPadding(c, 10, 12, 12, 12)
	_H.new("UIListLayout", { Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder, Parent = c })
	local head = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 30),
		BackgroundTransparency = 1,
		LayoutOrder = 1,
		Parent = c,
	})
	local left = _H.new("Frame", {
		Size = UDim2.new(0, 0, 1, 0),
		AutomaticSize = Enum.AutomaticSize.X,
		BackgroundTransparency = 1,
		Parent = head,
	})
	_H.new("UIListLayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		Padding = UDim.new(0, 12),
		VerticalAlignment = Enum.VerticalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = left,
	})
	_H.autoLabel(left, title, 1, Enum.Font.GothamBold, 15, _H.Theme.text)
	local ord = 2
	local d = _H.new("TextLabel", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.None,
		LayoutOrder = ord,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 12,
		TextColor3 = _H.Theme.dim,
		Text = desc or "",
		TextWrapped = true,
		TextXAlignment = Enum.TextXAlignment.Left,
		Visible = false,
		Parent = c,
	})
	ord = ord + 1
	if alwaysDesc and alwaysDesc ~= "" then
		_H.new("TextLabel", {
			Size = UDim2.new(1, 0, 0, 0),
			AutomaticSize = Enum.AutomaticSize.Y,
			LayoutOrder = ord,
			BackgroundTransparency = 1,
			Font = Enum.Font.Gotham,
			TextSize = 12,
			TextColor3 = _H.Theme.dim,
			Text = alwaysDesc,
			TextWrapped = true,
			TextXAlignment = Enum.TextXAlignment.Left,
			Parent = c,
		})
		ord = ord + 1
	end
	local q = _H.new("TextButton", {
		Size = UDim2.new(0, 26, 0, 26),
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, 0, 0.5, 0),
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = false,
		Text = "?",
		Font = Enum.Font.GothamBold,
		TextSize = 14,
		TextColor3 = _H.Theme.accent,
		Parent = head,
	})
	_H.addCorner(q, 13)
	_H.addStroke(q, _H.Theme.stroke, 1)
	q.MouseButton1Click:Connect(function()
		local show = not d.Visible
		d.Visible = show
		d.AutomaticSize = show and Enum.AutomaticSize.Y or Enum.AutomaticSize.None
		q.BackgroundColor3 = show and _H.Theme.accent or _H.Theme.panel2
		q.TextColor3 = show and _H.Theme.dark or _H.Theme.accent
	end)
	local body = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = ord,
		BackgroundTransparency = 1,
		Parent = c,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, Parent = body })
	return body, left
end
_H.farmPetScanStatus = function()
	local entries = _H.scanFarmPetEntries(true)
	local parts = {}
	for _, e in ipairs(entries) do table.insert(parts, e.label) end
	if #entries > 0 then
		_H.setStatus((("Pets in Farm: %d — %s"):format(#entries, table.concat(parts, ", "))))
	else
		_H.setStatus("Pets in Farm: 0 — walang pet sa Workspace.PetsPhysical")
	end
end
do
	local cfg = _H.Config.FruitMethod.Lead
	local body, left = _H.fruitCard("Lead All Pet", _H.Descs.Lead, 1, "PetLeadService_RE — auto hawak Pet Lead tapos Unequip")
	_H.findLeadAllTool = function()
		local containers = {}
		local bp = _H.player:FindFirstChildOfClass("Backpack")
		if bp then table.insert(containers, bp) end
		local char = _H.player.Character
		if char then table.insert(containers, char) end
		for _, c in ipairs(containers) do
			local okc, kids = pcall(function() return c:GetChildren() end)
			if okc and type(kids) == "table" then
				for _, d in ipairs(kids) do
					local okT, isTool = pcall(function() return d:IsA("Tool") end)
					if okT and isTool and string.find(string.lower(tostring(d.Name)), "lead", 1, true) then
						return d
					end
				end
			end
		end
		return nil
	end
	_H.leadSwitch = nil
	_H.leadBusy = false
	_H.findPetsPhysicalPet = function(key)
		local root = workspace:FindFirstChild("PetsPhysical")
		if not root then return nil end
		local want = string.lower(tostring(key or ""))
		want = string.match(want, "(%x+%-%x+%-%x+%-%x+%-%x+)") or want
		if want == "" then return nil end
		local function isMatch(d)
			local id = string.match(string.lower(tostring(d.Name)), "(%x+%-%x+%-%x+%-%x+%-%x+)")
			return id == want
		end
		for _, d in ipairs(root:GetChildren()) do
			if isMatch(d) then return d end
		end
		local okD, desc = pcall(function() return root:GetDescendants() end)
		if okD and type(desc) == "table" then
			for _, d in ipairs(desc) do
				if isMatch(d) then return d end
			end
		end
		return nil
	end
	_H.startLeadAll = function()
		if _H.leadBusy then return end
		local picks = _H.cleanFarmPetPick(cfg.pick)
		if #picks == 0 then
			_H.setStatus("Lead All: walang napiling pet sa Select Pet")
			cfg.enabled = false
			if _H.leadSwitch then _H.leadSwitch(false) end
			return
		end
		_H.leadBusy = true
		task.spawn(function()
			local ok, err = pcall(function()
				local leadTool = _H.findLeadAllTool()
				local ch0 = _H.player.Character
				local hum0 = ch0 and ch0:FindFirstChildOfClass("Humanoid")
				if leadTool and hum0 then
					pcall(function() hum0:EquipTool(leadTool) end)
					task.wait(0.25)
					print("[hub] Lead All: hinawakan " .. tostring(leadTool.Name))
				elseif not leadTool then
					print("[hub] Lead All: walang Pet Lead tool sa Backpack")
				end
				local ev = _H.Events:FindFirstChild("PetLeadService_RE")
				if not ev then
					local okW, w = pcall(function() return _H.Events:WaitForChild("PetLeadService_RE", 5) end)
					if okW then ev = w end
				end
				if not ev then
					_H.setStatus("Lead All: walang PetLeadService_RE sa GameEvents")
					print("[hub] Lead All: walang PetLeadService_RE sa GameEvents")
				else
					local fired, missing = 0, 0
					for _, key in ipairs(picks) do
						if not cfg.enabled then break end
						local pet = _H.findPetsPhysicalPet(key)
						if pet then
							local okF = pcall(function() ev:FireServer(pet) end)
							if okF then fired = fired + 1 end
						else
							missing = missing + 1
							print("[hub] Lead All: hindi nahanap sa PetsPhysical: " .. tostring(key))
						end
						task.wait(0.05)
					end
					print(("[hub] lead fired: %d/%d"):format(fired, #picks))
					_H.setStatus(("Lead All Pet: %d/%d fired%s"):format(fired, #picks, missing > 0 and (" (" .. missing .. " hindi nahanap)") or ""))
				end
				local ch1 = _H.player.Character
				local hum1 = ch1 and ch1:FindFirstChildOfClass("Humanoid")
				if hum1 and hum1.UnequipTools then pcall(function() hum1:UnequipTools() end) end
			end)
			if not ok then
				print("[hub] lead all error: " .. tostring(err))
				_H.setStatus("Lead All error: " .. tostring(err))
			end
			_H.leadBusy = false
			cfg.enabled = false
			if _H.leadSwitch then _H.leadSwitch(false) end
		end)
	end
	local _, leadSetter = _H.autoSwitch(left, "", function() return cfg.enabled end, function(v) cfg.enabled = v end, 2, function(on)
		if on then _H.startLeadAll() end
	end)
	_H.leadSwitch = leadSetter
	local r = _H.makeRow(body, 1, 32)
	cfg.pick = _H.cleanFarmPetPick(cfg.pick)
	_H.makeButton(r, "Scan Pets", 100, _H.Theme.accent3, _H.farmPetScanStatus, 1)
	_H.makeMultiSelect(r, {
		options = _H.scanFarmPetKeys,
		width = 250,
		label = "Lead",
		placeholder = "Select Pet",
		search = true,
		labelOf = _H.farmPetLabelOf,
		get = function() return _H.cleanFarmPetPick(cfg.pick) end,
		set = function(v) cfg.pick = v end,
	})
end
do
	local cfg = _H.Config.FruitMethod.Pet
	_H.boostEvent = nil
	local okB, ev = pcall(function() return _H.Events:WaitForChild("PetBoostService", 10) end)
	if okB and ev then _H.boostEvent = ev end
	if not _H.boostEvent then
		local okF, f = pcall(function() return _H.Events:FindFirstChild("PetBoostService") end)
		if okF then _H.boostEvent = f end
	end
	if not _H.boostEvent then
		print("[hub] Boost Pet: walang PetBoostService sa GameEvents")
	end
	_H.findTreatTool = function()
		local function scanContainer(c)
			if not c then return nil end
			for _, d in ipairs(c:GetChildren()) do
				if d:IsA("Tool") then
					local low = string.lower(tostring(d.Name))
					if string.find(low, "toy", 1, true) and (string.find(low, "medium", 1, true) or string.find(low, "medium", 1, true)) then
						return d
					end
					if string.find(low, "medium", 1, true) and string.find(low, "pet toy", 1, true) then
						return d
					end
				end
			end
			return nil
		end
		local char = _H.player.Character
		local found = scanContainer(char)
		if found then return found end
		local bp = _H.player:FindFirstChildOfClass("Backpack")
		return scanContainer(bp)
	end
	_H.boostRunning = false
	_H.setBoostSwitch = nil
	_H.runBoostPet = function()
		if _H.boostRunning or not cfg.enabled then return end
		_H.boostRunning = true
		task.spawn(function()
			local ok, err = pcall(function()
				local char = _H.player.Character
				local hum = char and char:FindFirstChildOfClass("Humanoid")
				local treat = _H.findTreatTool()
				if treat then
					if hum then pcall(function() hum:EquipTool(treat) end) end
					task.wait(0.2)
				else
					_H.setStatus("Boost Pet: walang Medium Pet Toy sa Backpack")
				end
				local picks = cfg.pick
				local want, wantCount = {}, 0
				if type(picks) == "table" then
					for _, k in ipairs(picks) do
						local kk = string.lower(tostring(k))
						if not want[kk] then want[kk] = true wantCount = wantCount + 1 end
					end
				end
				if wantCount == 0 then
					_H.setStatus("Boost Pet: wala pang napiling pet")
				elseif not _H.boostEvent then
					_H.setStatus("Boost Pet: walang PetBoostService sa GameEvents")
				else
					local entries = _H.scanFarmPetEntries(true)
					local fired = 0
					for _, e in ipairs(entries) do
						if not cfg.enabled then break end
						if want[e.key] then
							pcall(function() _H.boostEvent:FireServer("ApplyBoost", "{" .. e.key .. "}") end)
							fired = fired + 1
							task.wait(0.2)
						end
					end
					local msg = ("Boost Pet: %d/%d na-boost"):format(fired, wantCount)
					if fired < wantCount then msg = msg .. ", " .. tostring(wantCount - fired) .. " wala na sa Farm" end
					_H.setStatus(msg)
				end
				local char2 = _H.player.Character
				local hum2 = char2 and char2:FindFirstChildOfClass("Humanoid")
				if hum2 and hum2.UnequipTools then pcall(function() hum2:UnequipTools() end) end
			end)
			if not ok then
				print("[hub] boost pet error: " .. tostring(err))
				_H.setStatus("Boost Pet error: " .. tostring(err))
			end
			_H.boostRunning = false
			if _H.setBoostSwitch then _H.setBoostSwitch(false) end
		end)
	end
	local body, left = _H.fruitCard("Boost Pet", _H.Descs.Pet, 2)
	local _, boostSetter = _H.autoSwitch(left, "", function() return cfg.enabled end, function(v) cfg.enabled = v end, 2, function(on)
		if on then _H.runBoostPet() end
	end)
	_H.setBoostSwitch = boostSetter
	local r = _H.makeRow(body, 1, 32)
	cfg.pick = _H.cleanFarmPetPick(cfg.pick)
	_H.makeButton(r, "Scan Pets", 100, _H.Theme.accent3, _H.farmPetScanStatus, 1)
	_H.makeMultiSelect(r, {
		options = _H.scanFarmPetKeys,
		width = 250,
		label = "Pet",
		placeholder = "Select Pet",
		search = true,
		labelOf = _H.farmPetLabelOf,
		get = function() return _H.cleanFarmPetPick(cfg.pick) end,
		set = function(v) cfg.pick = v end,
	})
	if cfg.enabled then _H.runBoostPet() end
end
do
	local cfg = _H.Config.FruitMethod.Sprinkler
	if type(cfg.extra) ~= "table" then cfg.extra = {} end
	local body, left = _H.fruitCard("Place Sprinkler", _H.Descs.Sprinkler, 3)
	for _, c in ipairs(body:GetChildren()) do
		if c:IsA("UIListLayout") then c.Padding = UDim.new(0, 4) end
	end
	_H.setSprinklerSwitch = nil
	_H.startSprinklerAuto = nil
	local _, sprSwitchSetter = _H.autoSwitch(left, "", function() return cfg.enabled end, function(v) cfg.enabled = v end, 3, function(on)
		if on and _H.startSprinklerAuto then _H.startSprinklerAuto() end
	end)
	_H.setSprinklerSwitch = sprSwitchSetter
	_H.makeInput(left, 44, function() return cfg.speed end, function(v)
		cfg.speed = math.max(0.01, tonumber(v) or 0.1)
	end, 4, true)
	_H.normEntry = function(entry)
		if type(entry) ~= "table" then entry = {} end
		if type(entry.item) ~= "string" then entry.item = "" end
		entry.item = string.gsub(entry.item, "%s+x%d+$", "")
		if type(entry.count) ~= "number" then entry.count = 1 end
		entry.count = math.max(1, math.floor(entry.count))
		entry.targetKind = "Tree"
		return entry
	end
	_H.normEntry(cfg)
	cfg.targetKind = "Tree"
	cfg.speed = tonumber(cfg.speed) or 0.1
	if cfg.speed < 0.01 then cfg.speed = 0.01 end
	if type(cfg.target) ~= "string" then cfg.target = "" end
	if type(cfg.safety) ~= "table" then cfg.safety = {} end
	if type(cfg.safetyExtra) ~= "table" then cfg.safetyExtra = {} end
	_H.normEntry(cfg.safety)
	cfg.extra = {}
	cfg.safetyExtra = {}
	_H.badPick = function(v)
		return v == "Stem" or v == "Stem/Can_plant" or v == "Can_plant" or v == "Pancake" or v == "Tree"
	end
	if _H.badPick(cfg.item) then cfg.item = "" end
	if _H.badPick(cfg.target) then cfg.target = "" end
	if type(cfg.safety) == "table" and _H.badPick(cfg.safety.item) then cfg.safety.item = "" end
	for _, e in ipairs(cfg.extra) do if type(e) == "table" and _H.badPick(e.item) then e.item = "" end end
	_H.rareSpr = function(nm)
		return type(nm) == "string" and string.find(string.lower(nm), "master sprinkler", 1, true) ~= nil
	end
	if type(cfg.safety) == "table" and cfg.safety.item ~= "" and not _H.rareSpr(cfg.safety.item) then cfg.safety.item = "" end
	for _, e in ipairs(cfg.safetyExtra) do if type(e) == "table" and e.item ~= "" and not _H.rareSpr(e.item) then e.item = "" end end
	for _, e in ipairs(cfg.safetyExtra) do if type(e) == "table" and _H.badPick(e.item) then e.item = "" end end
	_H.saveConfig()
	_H.sprinklerEvent = nil
	_H.getSprinklerEvent = function()
		if _H.sprinklerEvent and _H.sprinklerEvent.Parent then return _H.sprinklerEvent end
		local ok, ev = pcall(function() return _H.Events:WaitForChild("SprinklerService", 5) end)
		if ok and ev then _H.sprinklerEvent = ev end
		return _H.sprinklerEvent
	end
	_H.PANCAKE_TARGET = "Pancake"
	_H.findPancakePart = function()
		return _H.findPancakeObject()
	end
	_H.sprinklerPlantList = function()
		local list = {}
		local farms = _H.Lists.Own.farms()
		if #farms > 0 then
			for _, farm in ipairs(farms) do
				local important = farm:FindFirstChild("Important")
				local plants = important and important:FindFirstChild("Plants_Physical")
				if plants then
					for _, d in ipairs(plants:GetChildren()) do
						if d:IsA("Model") or d:IsA("BasePart") then
							local nm = tostring(d.Name)
							local low = string.lower(nm)
							if nm ~= "" and not string.find(low, "stem", 1, true) and not string.find(low, "can_plant", 1, true) then
								local okP, pos = pcall(function() return d:IsA("Model") and d:GetPivot().Position or d.Position end)
								if okP and pos then table.insert(list, { name = nm, obj = d, pos = pos }) end
							end
						end
					end
				end
			end
		end
		table.sort(list, function(a, b)
			if a.name ~= b.name then return a.name < b.name end
			if a.pos.X ~= b.pos.X then return a.pos.X < b.pos.X end
			if a.pos.Z ~= b.pos.Z then return a.pos.Z < b.pos.Z end
			return a.pos.Y < b.pos.Y
		end)
		return list
	end
	_H.sprinklerPlantChoices = function()
		local out = { _H.PANCAKE_TARGET }
		local counts = {}
		for _, e in ipairs(_H.sprinklerPlantList()) do
			counts[e.name] = (counts[e.name] or 0) + 1
			table.insert(out, e.name .. " #" .. tostring(counts[e.name]))
		end
		return out
	end
	_H.resolveSprinklerTarget = function(target)
		if type(target) ~= "string" or target == "" then return nil, "piliin muna yung plant sa Select Plants" end
		if target == _H.PANCAKE_TARGET then
			local part = _H.findPancakePart()
			local p = _H.pivotPosition(part)
			if part and p then return { pancake = true, part = part, pos = p, label = _H.PANCAKE_TARGET } end
			return nil, "walang Pancake sa Important.Cosmetic_Physical"
		end
		local base, idx = string.match(target, "^(.-)%s*#(%d+)$")
		idx = tonumber(idx)
		local list = _H.sprinklerPlantList()
		if base then
			local n = 0
			for _, e in ipairs(list) do
				if e.name == base then
					n = n + 1
					if n == idx then return e end
				end
			end
			return nil, "wala nang " .. tostring(target) .. " sa Farm"
		end
		for _, e in ipairs(list) do
			if e.name == target then return e end
		end
		return nil, "walang " .. tostring(target) .. " na plant sa Farm"
	end
	_H.closestPlantOf = function(name)
		local char = _H.player.Character
		local root = char and char:FindFirstChild("HumanoidRootPart")
		if not root then return nil end
		local farms = _H.Lists.Own.farms()
		if #farms == 0 then return nil end
		local want = string.lower(tostring(name or ""))
		if want == "" then return nil end
		local best, bestDist = nil, math.huge
		for _, farm in ipairs(farms) do
			local important = farm:FindFirstChild("Important")
			local plants = important and important:FindFirstChild("Plants_Physical")
			if plants then
				for _, p in ipairs(plants:GetChildren()) do
					if (p:IsA("Model") or p:IsA("BasePart")) and string.lower(tostring(p.Name)) == want then
						local pos = p:IsA("Model") and p:GetPivot().Position or p.Position
						local d = (pos - root.Position).Magnitude
						if d < bestDist then bestDist = d best = p end
					end
				end
			end
		end
		return best
	end
	_H.collectPlantLocations = function()
		local out = {}
		local farms = _H.Lists.Own.farms()
		if #farms == 0 then return out end
		for _, farm in ipairs(farms) do
			local imp = farm:FindFirstChild("Important")
			local locs = imp and imp:FindFirstChild("Plant_Locations")
			if locs then
				for _, child in ipairs(locs:GetChildren()) do
					if child:IsA("BasePart") then
						table.insert(out, child)
					else
						local okD, desc = pcall(function() return child:GetDescendants() end)
						if okD and type(desc) == "table" then
							for _, d in ipairs(desc) do
								if d:IsA("BasePart") then table.insert(out, d) end
							end
						end
					end
				end
			end
		end
		return out
	end
	_H.surfacePointAbove = function(loc, topPos)
		local filter = RaycastParams.new()
		filter.FilterType = Enum.RaycastFilterType.Exclude
		local exclude = {}
		local ch = _H.player.Character
		if ch then table.insert(exclude, ch) end
		local farmRoot = workspace:FindFirstChild("Farm")
		if farmRoot then
			for _, farm in ipairs(farmRoot:GetChildren()) do
				local imp = farm:FindFirstChild("Important")
				if imp then
					local locsFolder = imp:FindFirstChild("Plant_Locations")
					if locsFolder then table.insert(exclude, locsFolder) end
					local plantsFolder = imp:FindFirstChild("Plants_Physical")
					if plantsFolder then table.insert(exclude, plantsFolder) end
				end
			end
		end
		filter.FilterDescendantsInstances = exclude
		local base = topPos or loc.Position
		local okH, hit = pcall(function()
			return workspace:Raycast(base + Vector3.new(0, 25, 0), Vector3.new(0, -80, 0), filter)
		end)
		if okH and hit then return hit.Position end
		return nil
	end
	_H.spotForPlant = function(plant, locations, used)
		local ppos = _H.pivotPosition(plant)
		if not ppos then return nil, "walang position yung plant" end
		local cands = {}
		for _, loc in ipairs(locations) do
			if not (used and used[loc]) then
				table.insert(cands, { loc = loc, d = (loc.Position - ppos).Magnitude })
			end
		end
		table.sort(cands, function(a, b) return a.d < b.d end)
		if #cands == 0 then return nil, "walang Plant_Locations sa Farm (o ubos na yung spot)" end
		local filter = RaycastParams.new()
		filter.FilterDescendantsInstances = locations
		filter.FilterType = Enum.RaycastFilterType.Include
		local lastErr = "walang raycasthit sa Plant_Locations"
		for idx = 1, math.min(#cands, 16) do
			local loc = cands[idx].loc
			local okR, hit = pcall(function()
				return workspace:Raycast(loc.Position + Vector3.new(0, 10, 0), Vector3.new(0, -20, 0), filter)
			end)
			local locTop = (okR and hit and hit.Position) or loc.Position
			local inst = (okR and hit and hit.Instance) or loc
			local okOwn, ownerVal = pcall(function() return inst.Parent.Parent.Data.Owner.Value end)
			if okOwn and ownerVal == "" then
				lastErr = "walang owner yung plot"
			else
				local pos = locTop
				local okS, surface = pcall(_H.surfacePointAbove, loc, locTop)
				if okS and surface then pos = surface end
				return { pos = pos, loc = loc, inst = inst, locTop = locTop }, nil
			end
		end
		return nil, lastErr
	end
	_H.findSprinklerTool = function(name)
		local want = string.lower(string.gsub(tostring(name or ""), "%s+x%d+$", ""))
		if want == "" then return nil, false end
		local char = _H.player.Character
		if char then
			for _, d in ipairs(char:GetChildren()) do
				if d:IsA("Tool") and string.lower(_H.sprinklerBaseName(d)) == want then return d, true end
			end
		end
		local bp = _H.player:FindFirstChildOfClass("Backpack")
		if bp then
			for _, d in ipairs(bp:GetChildren()) do
				if d:IsA("Tool") and string.lower(_H.sprinklerBaseName(d)) == want then return d, false end
			end
		end
		return nil, false
	end
	_H.sprinklerPosFor = function(target, index)
		if type(target) ~= "table" then return nil end
		local p = target.pos
		if not p and target.obj then p = _H.pivotPosition(target.obj) end
		if not p and target.part then p = _H.pivotPosition(target.part) end
		if not p then return nil end
		local idx = tonumber(index) or 1
		local x, z = p.X, p.Z
		if idx >= 2 then
			local ang = (idx - 1) * (math.pi * 2 / 3)
			x = x + math.cos(ang) * 1.2
			z = z + math.sin(ang) * 1.2
		end
		return Vector3.new(x, 0.135528564453125, z)
	end
	_H.scanSprinklerNear = function(pos)
		local found = {}
		local function walk(inst, path, depth)
			if depth > 8 then return end
			local okC, kids = pcall(function() return inst:GetChildren() end)
			if not okC or type(kids) ~= "table" then return end
			for _, d in ipairs(kids) do
				local nm = tostring(d.Name)
				walk(d, path .. "." .. nm, depth + 1)
				local low = string.lower(nm)
				if string.find(low, "sprinkler", 1, true) then
					local okP, p = pcall(function()
						if d:IsA("Model") then return d:GetPivot().Position
						elseif d:IsA("BasePart") then return d.Position end
					end)
					if okP and p and pos and (p - pos).Magnitude <= 30 then
						table.insert(found, ("Workspace%s.%s @ (%.1f, %.1f, %.1f) dist %.1f"):format(path, nm, p.X, p.Y, p.Z, (p - pos).Magnitude))
					end
				end
			end
		end
		walk(workspace, "", 0)
		if #found > 0 then
			print("[hub] sprinkler scan (Dex-style): " .. table.concat(found, " | "))
			_H.setStatus("sprinkler scan: " .. tostring(#found) .. " nakita — tingnan ang console")
		else
			print(("[hub] sprinkler scan: walang sprinkler na nakita malapit sa (%.1f, %.1f, %.1f) — check mo sa Dex kung nasaan"):format(pos and pos.X or 0, pos and pos.Y or 0, pos and pos.Z or 0))
		end
		return found
	end
	_H.unequipSprinklerTools = function()
		local char = _H.player.Character
		if not char then return end
		local hum = char:FindFirstChildOfClass("Humanoid")
		if hum and hum.UnequipTools then pcall(function() hum:UnequipTools() end) end
		local bp = _H.player:FindFirstChildOfClass("Backpack")
		if bp then
			for _, d in ipairs(char:GetChildren()) do
				if d:IsA("Tool") and string.find(string.lower(tostring(d.Name)), "sprinkler", 1, true) then
					pcall(function() d.Parent = bp end)
				end
			end
		end
		task.wait(0.1)
	end
	_H.holdSprinklerTool = function(item)
		local tool, held = _H.findSprinklerTool(item)
		if not tool then return false, "walang " .. tostring(item) .. " sa Backpack" end
		if held then return true end
		local char = _H.player.Character
		local hum = char and char:FindFirstChildOfClass("Humanoid")
		if not hum then return false, "walang character" end
		local ok = pcall(function() hum:EquipTool(tool) end)
		if not ok then pcall(function() tool.Parent = char end) end
		local t0 = os.clock()
		while os.clock() - t0 < 2 do
			if tool.Parent == char then return true end
			task.wait(0.05)
		end
		return tool.Parent == char, "hindi nahawakan: " .. tostring(item)
	end
	_H.sprinklerRunning = false
	_H.startSprinklerAuto = function()
		if _H.sprinklerRunning then return end
		local ev = _H.getSprinklerEvent()
		if not ev then
			_H.setStatus("Sprinkler: walang SprinklerService sa GameEvents")
			if _H.setSprinklerSwitch then _H.setSprinklerSwitch(false) end
			return
		end
		if type(cfg.target) ~= "string" or cfg.target == "" then
			_H.setStatus("Sprinkler: piliin muna yung plant sa Select Plants")
			if _H.setSprinklerSwitch then _H.setSprinklerSwitch(false) end
			return
		end
		local todo = {}
		local rows = { cfg }
		for _, e in ipairs(cfg.extra) do table.insert(rows, e) end
		for _, e in ipairs(rows) do
			e = _H.normEntry(e)
			local cnt = math.max(1, math.floor(tonumber(e.count) or 1))
			if type(e.item) == "string" and e.item ~= "" then
				table.insert(todo, { item = e.item, count = cnt })
			end
		end
		if #todo == 0 then
			_H.setStatus("wala pang sprinkler — piliin muna sa Select Sprinkler")
			if _H.setSprinklerSwitch then _H.setSprinklerSwitch(false) end
			return
		end
		_H.sprinklerRunning = true
		task.spawn(function()
			local ok, err = pcall(function()
				local placedTotal = 0
				local speed = tonumber(cfg.speed) or 0.1
				if speed < 0.01 then speed = 0.01 end
				local used = {}
				for _, row in ipairs(todo) do
					if not cfg.enabled then break end
					local target, terr = _H.resolveSprinklerTarget(cfg.target)
					if not target then
						_H.setStatus("Place Sprinkler: " .. tostring(terr))
						break
					end
					local held, herr = _H.holdSprinklerTool(row.item)
					if not held then
						_H.setStatus("Place Sprinkler: " .. tostring(herr or ("walang " .. row.item)))
						print("[hub] sprinkler hold failed: " .. tostring(herr))
						break
					end
					task.wait(0.15)
					local done = 0
					for i = 1, row.count do
						if not cfg.enabled then break end
						local toolNow, toolHeld = _H.findSprinklerTool(row.item)
						if not toolNow then
							_H.setStatus("Place Sprinkler: naubos na yung " .. tostring(row.item))
							break
						end
						if not toolHeld then
							_H.holdSprinklerTool(row.item)
							task.wait(0.12)
						end
						local pos = _H.sprinklerPosFor(target, i)
						if not pos then
							_H.setStatus("Place Sprinkler: walang position yung " .. tostring(cfg.target))
							print("[hub] sprinkler: walang position yung " .. tostring(cfg.target))
							break
						end
						local ch2 = _H.player.Character
						local root2 = ch2 and ch2:FindFirstChild("HumanoidRootPart")
						if root2 then
							print(("[hub] sprinkler Create at %.2f %.2f %.2f (dist %.1f)"):format(pos.X, pos.Y, pos.Z, (root2.Position - pos).Magnitude))
						end
						local fired, ferr = pcall(function() ev:FireServer("Create", CFrame.new(pos)) end)
						if not fired then print("[hub] sprinkler fire error: " .. tostring(ferr)) end
						task.spawn(function()
							task.wait(0.7)
							pcall(_H.scanSprinklerNear, pos)
						end)
						done = done + 1
						placedTotal = placedTotal + 1
						_H.setStatus((("Place Sprinkler: %s %d/%d (%s)"):format(row.item, done, row.count, tostring(cfg.target))))
						task.wait(math.max(speed, 0.1))
					end
					print((("[hub] sprinkler %s placed %d/%d on %s"):format(row.item, done, row.count, tostring(cfg.target))))
				end
				_H.setStatus((cfg.enabled and ("Place Sprinkler done — %d placed — OFF"):format(placedTotal) or ("Place Sprinkler stopped — %d placed — OFF"):format(placedTotal)))
				print((("[hub] Place Sprinkler done — %d placed"):format(placedTotal)))
			end)
			pcall(_H.unequipSprinklerTools)
			if not ok then
				print("[hub] sprinkler error: " .. tostring(err))
				_H.setStatus("Sprinkler error: " .. tostring(err))
			end
			_H.sprinklerRunning = false
			if _H.setSprinklerSwitch then _H.setSprinklerSwitch(false) end
		end)
	end
	_H.treeRow = _H.makeRow(body, 1, 32)
	local _, refreshTree
	_, refreshTree = _H.makeSelect(_H.treeRow, {
		options = function()
			return _H.sprinklerPlantChoices()
		end,
		width = 176,
		label = "Plants",
		placeholder = "Select Plants",
		search = true,
		order = 1,
		get = function() return cfg.target end,
		set = function(v) cfg.target = v end,
	})
	_H.makeButton(_H.treeRow, "Scan Farm", 84, _H.Theme.accent3, function()
		local choices = _H.sprinklerPlantChoices()
		if refreshTree then refreshTree() end
		_H.setStatus((("Plants in Farm: %d%s"):format(#choices - 1, #choices > 1 and (" — " .. table.concat(choices, ", ")) or "")))
		print("[hub] sprinkler plants (own farm): " .. table.concat(choices, " | "))
	end, 2)
	_H.tpAnchor, _H.tpWeld, _H.tpBtn = nil, nil, nil
	_H.tpClearWeld = function()
		if _H.tpWeld then pcall(function() _H.tpWeld:Destroy() end) _H.tpWeld = nil end
		if _H.tpAnchor then pcall(function() _H.tpAnchor:Destroy() end) _H.tpAnchor = nil end
		if _H.tpBtn then
			_H.tpBtn.Text = "Teleport"
			_H.tpBtn.BackgroundColor3 = _H.Theme.accent
		end
	end
	_H.Lists.Own.tpClearWeld = _H.tpClearWeld
	_H.tpBtn = _H.makeButton(_H.treeRow, "Teleport", 78, _H.Theme.accent, function()
		if _H.tpAnchor or _H.tpWeld then
			_H.tpClearWeld()
			if _H.Config.Player and _H.Config.Player.noclip then
				_H.Lists.Own.noclipGraceUntil = os.clock() + 1.5
			end
			_H.setStatus("Unteleport: tanggal na yung weld")
			print("[hub] unteleport: weld removed")
			return
		end
		local target, terr = _H.resolveSprinklerTarget(cfg.target)
		if not target then
			_H.setStatus("Teleport: " .. tostring(terr))
			return
		end
		local pos = target.pos
		if not pos and target.obj then pos = _H.pivotPosition(target.obj) end
		if not pos then
			_H.setStatus("Teleport: walang position yung " .. tostring(cfg.target))
			return
		end
		local okT = _H.Lists.Own.tp(pos, cfg.target)
		if okT then
			local ch = _H.player.Character
			local root = ch and ch:FindFirstChild("HumanoidRootPart")
			if root then
				local anchor = Instance.new("Part")
				anchor.Name = "HubTPAnchor"
				anchor.Size = Vector3.new(1, 1, 1)
				anchor.Transparency = 1
				anchor.Anchored = true
				anchor.CanCollide = false
				anchor.CanQuery = false
				anchor.CanTouch = false
				anchor.CastShadow = false
				anchor.CFrame = CFrame.new(root.Position)
				anchor.Parent = workspace
				local w = Instance.new("WeldConstraint")
				w.Name = "HubTPWeld"
				w.Part0 = anchor
				w.Part1 = root
				w.Parent = anchor
				_H.tpAnchor, _H.tpWeld = anchor, w
				pcall(function()
					root.AssemblyLinearVelocity = Vector3.new(0, 0, 0)
					root.AssemblyAngularVelocity = Vector3.new(0, 0, 0)
				end)
				if _H.Config.Player and _H.Config.Player.noclip then
					_H.Lists.Own.noclipGraceUntil = 0
				end
			end
			_H.tpBtn.Text = "Unteleport"
			_H.tpBtn.BackgroundColor3 = _H.Theme.red
			_H.setStatus("Teleport: naka-weld sa " .. tostring(cfg.target) .. " — pindutin Unteleport para alisin")
			print("[hub] sprinkler teleport + weld to " .. tostring(cfg.target))
		end
	end, 3)
	_H.safetyBusy = false
	_H.manualPut = function(entry)
		local item = (type(entry) == "table" and type(entry.item) == "string") and entry.item or ""
		if item == "" then
			_H.setStatus("wala pang sprinkler — piliin muna sa Choose Sprinkler")
			return
		end
		if type(cfg.target) ~= "string" or cfg.target == "" then
			_H.setStatus("Safety: piliin muna yung plant sa [ Plants ] [ Scan Farm ] sa taas")
			return
		end
		if _H.safetyBusy then return end
		local ev = _H.getSprinklerEvent()
		if not ev then
			_H.setStatus("Safety: walang SprinklerService sa GameEvents")
			return
		end
		_H.saveConfig()
		_H.safetyBusy = true
		task.spawn(function()
			local ok, err = pcall(function()
				local target, terr = _H.resolveSprinklerTarget(cfg.target)
				if not target then
					_H.setStatus("Safety: " .. tostring(terr))
					return
				end
				local held, herr = _H.holdSprinklerTool(item)
				if not held then
					_H.setStatus("Safety: " .. tostring(herr or ("walang " .. item)))
					print("[hub] safety hold failed: " .. tostring(herr))
					return
				end
				task.wait(0.15)
				local pos = _H.sprinklerPosFor(target, 1)
				if not pos then
					_H.setStatus("Safety: walang position yung " .. tostring(cfg.target))
					return
				end
				local ch2 = _H.player.Character
				local root2 = ch2 and ch2:FindFirstChild("HumanoidRootPart")
				if root2 then
					print(("[hub] safety Create at %.2f %.2f %.2f (dist %.1f)"):format(pos.X, pos.Y, pos.Z, (root2.Position - pos).Magnitude))
				end
				local okF, ferr = pcall(function() ev:FireServer("Create", CFrame.new(pos)) end)
				if not okF then print("[hub] safety fire error: " .. tostring(ferr)) end
				task.spawn(function()
					task.wait(0.7)
					pcall(_H.scanSprinklerNear, pos)
				end)
				_H.setStatus(("Safety: %s placed sa %s"):format(item, tostring(cfg.target)))
				print(("[hub] safety %s placed on %s"):format(item, tostring(cfg.target)))
			end)
			if not ok then
				print("[hub] safety error: " .. tostring(err))
				_H.setStatus("Safety error: " .. tostring(err))
			end
			_H.safetyBusy = false
		end)
	end
	_H.makeCollapse = function(parent, order, target, topGap)
		if topGap and topGap > 0 then
			_H.new("Frame", {
				Size = UDim2.new(1, 0, 0, topGap),
				LayoutOrder = (order or 1) - 0.5,
				BackgroundTransparency = 1,
				Parent = parent,
			})
		end
		local row = _H.new("Frame", {
			Size = UDim2.new(1, 0, 0, 22),
			LayoutOrder = order or 1,
			BackgroundTransparency = 1,
			Parent = parent,
		})
		local b = _H.new("TextButton", {
			Size = UDim2.new(0, 24, 0, 22),
			Position = UDim2.new(0, 0, 0, 0),
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			AutoButtonColor = false,
			Text = "v",
			Font = Enum.Font.GothamBold,
			TextSize = 14,
			TextColor3 = _H.Theme.dim,
			TextXAlignment = Enum.TextXAlignment.Left,
			Parent = row,
		})
		b.MouseButton1Click:Connect(function()
			local show = not target.Visible
			target.Visible = show
			b.Text = show and "v" or ">"
		end)
		return b
	end
	_H.buildGroup = function(host, base, extra, isSafety)
		local rowFrames = {}
		local function allEntries()
			local out = { base }
			for _, e in ipairs(extra) do table.insert(out, e) end
			return out
		end
		local function clearRows()
			for _, f in ipairs(rowFrames) do
				if f and f.Destroy then f:Destroy() end
			end
			rowFrames = {}
		end
		local function addLast()
			local out = allEntries()
			local last = _H.normEntry(out[#out])
			local newEntry = _H.normEntry({ item = last.item or "", count = last.count or 1 })
			table.insert(extra, newEntry)
			_H.saveConfig()
		end
		local function removeLast()
			local out = allEntries()
			if #out <= 1 then
				base.item = ""
				base.count = 1
			else
				table.remove(extra)
			end
			_H.saveConfig()
		end
		local function buildRow(index, entry)
			local holder = _H.new("Frame", {
				Size = UDim2.new(1, 0, 0, 0),
				AutomaticSize = Enum.AutomaticSize.Y,
				LayoutOrder = index,
				BackgroundTransparency = 1,
				Parent = host,
			})
			local top = _H.makeRow(holder, 1, 30)
			_H.makeSelect(top, {
				options = isSafety and _H.scanSafetySprinklers or _H.scanSprinklers,
				width = 150,
				label = "Sprinkler item",
				placeholder = "Select Sprinkler",
				search = false,
				noChevron = true,
				order = 1,
				get = function() return entry.item end,
				set = function(v) entry.item = v end,
			})
			if isSafety then
				local putBtn = _H.new("TextButton", {
					Size = UDim2.new(0, 56, 0, 28),
					LayoutOrder = 2,
					BackgroundColor3 = _H.Theme.panel2,
					BorderSizePixel = 0,
					AutoButtonColor = true,
					Text = "Place",
					Font = Enum.Font.GothamBold,
					TextSize = 12,
					TextColor3 = _H.Theme.accent,
					Parent = top,
				})
				_H.addCorner(putBtn, 8)
				_H.addStroke(putBtn, _H.Theme.stroke, 1)
				putBtn.MouseButton1Click:Connect(function()
					local ok, err = pcall(_H.manualPut, entry)
					if not ok then
						print("[hub] sprinkler put error: " .. tostring(err))
						_H.setStatus("error: " .. tostring(err))
					end
				end)
			else
				local box = _H.makeInput(top, 44, function() return entry.count end, function(v) entry.count = math.max(1, math.floor(tonumber(v) or 1)) end, 2, true)
			end
			return holder
		end
		local rebuild
		local function buildControls(order)
			local bottom = _H.new("Frame", {
				Size = UDim2.new(0, 202, 0, 28),
				LayoutOrder = order,
				BackgroundTransparency = 1,
				Parent = host,
			})
			_H.new("UIListLayout", {
				FillDirection = Enum.FillDirection.Horizontal,
				Padding = UDim.new(0, 6),
				HorizontalAlignment = Enum.HorizontalAlignment.Center,
				VerticalAlignment = Enum.VerticalAlignment.Center,
				SortOrder = Enum.SortOrder.LayoutOrder,
				Parent = bottom,
			})
			local minusBtn = _H.new("TextButton", {
				Size = UDim2.new(0, 30, 0, 28),
				LayoutOrder = 1,
				BackgroundColor3 = _H.Theme.panel2,
				BorderSizePixel = 0,
				AutoButtonColor = true,
				Text = "-",
				Font = Enum.Font.GothamBold,
				TextSize = 18,
				TextColor3 = _H.Theme.accent,
				Parent = bottom,
			})
			_H.addCorner(minusBtn, 8)
			_H.addStroke(minusBtn, _H.Theme.stroke, 1)
			local plusBtn = _H.new("TextButton", {
				Size = UDim2.new(0, 30, 0, 28),
				LayoutOrder = 2,
				BackgroundColor3 = _H.Theme.accent,
				BorderSizePixel = 0,
				AutoButtonColor = true,
				Text = "+",
				Font = Enum.Font.GothamBold,
				TextSize = 18,
				TextColor3 = _H.Theme.dark,
				Parent = bottom,
			})
			_H.addCorner(plusBtn, 8)
			minusBtn.MouseButton1Click:Connect(function()
				local ok, err = pcall(function()
					removeLast()
					rebuild()
					_H.setStatus((isSafety and "safety rows: " or "sprinkler rows: ") .. #allEntries())
				end)
				if not ok then
					print("[hub] sprinkler remove error: " .. tostring(err))
					_H.setStatus("error: " .. tostring(err))
				end
			end)
			plusBtn.MouseButton1Click:Connect(function()
				local ok, err = pcall(function()
					addLast()
					rebuild()
					_H.setStatus((isSafety and "safety rows: " or "sprinkler rows: ") .. #allEntries())
				end)
				if not ok then
					print("[hub] sprinkler add error: " .. tostring(err))
					_H.setStatus("error: " .. tostring(err))
				end
			end)
			return bottom
		end
		rebuild = function()
			clearRows()
			local out = allEntries()
			for i, entry in ipairs(out) do
				table.insert(rowFrames, buildRow(i, _H.normEntry(entry)))
			end
			table.insert(rowFrames, buildControls(#out + 1))
		end
		rebuild()
	end
	_H.sprinklerHost = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Parent = body,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 4), SortOrder = Enum.SortOrder.LayoutOrder, Parent = _H.sprinklerHost })
	_H.sprinklerRows = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = 2,
		BackgroundTransparency = 1,
		Parent = _H.sprinklerHost,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder, Parent = _H.sprinklerRows })
	_H.makeCollapse(_H.sprinklerHost, 1, _H.sprinklerRows, 2)
	_H.buildGroup(_H.sprinklerRows, cfg, cfg.extra, false)
	_H.safetyRow = _H.makeRow(body, 4, 30)
	_H.new("TextLabel", {
		Size = UDim2.new(0, 0, 1, 0),
		AutomaticSize = Enum.AutomaticSize.X,
		LayoutOrder = 1,
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 15,
		TextColor3 = _H.Theme.text,
		TextXAlignment = Enum.TextXAlignment.Left,
		Text = "Safety",
		Parent = _H.safetyRow,
	})
	_H.new("Frame", {
		Size = UDim2.new(1, -140, 1, 0),
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Parent = _H.safetyRow,
	})
	_H.safetyQ = _H.new("TextButton", {
		Size = UDim2.new(0, 26, 0, 26),
		LayoutOrder = 4,
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = false,
		Text = "?",
		Font = Enum.Font.GothamBold,
		TextSize = 14,
		TextColor3 = _H.Theme.accent,
		Parent = _H.safetyRow,
	})
	_H.addCorner(_H.safetyQ, 13)
	_H.addStroke(_H.safetyQ, _H.Theme.stroke, 1)
	_H.safetyDesc = _H.new("TextLabel", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.None,
		LayoutOrder = 6,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 12,
		TextColor3 = _H.Theme.dim,
		Text = "Manual place lang: pick the plant in [ Plants ] [ Scan Farm ] at the top, choose the rarer sprinkler (Master / Grandmaster), then press Place — it places on that same plant. Safety does not turn on with Place Sprinkler auto.",
		TextWrapped = true,
		TextXAlignment = Enum.TextXAlignment.Left,
		Visible = false,
		Parent = body,
	})
	_H.safetyQ.MouseButton1Click:Connect(function()
		local show = not _H.safetyDesc.Visible
		_H.safetyDesc.Visible = show
		_H.safetyDesc.AutomaticSize = show and Enum.AutomaticSize.Y or Enum.AutomaticSize.None
		_H.safetyQ.BackgroundColor3 = show and _H.Theme.accent or _H.Theme.panel2
		_H.safetyQ.TextColor3 = show and _H.Theme.dark or _H.Theme.accent
	end)
	_H.safetyHost = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = 5,
		BackgroundTransparency = 1,
		Parent = body,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 4), SortOrder = Enum.SortOrder.LayoutOrder, Parent = _H.safetyHost })
	_H.safetyRows = _H.new("Frame", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		LayoutOrder = 2,
		BackgroundTransparency = 1,
		Parent = _H.safetyHost,
	})
	_H.new("UIListLayout", { Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder, Parent = _H.safetyRows })
	_H.makeCollapse(_H.safetyHost, 1, _H.safetyRows, 2)
	_H.buildGroup(_H.safetyRows, cfg.safety, cfg.safetyExtra, true)
end
do
	local cfg = _H.Config.FruitMethod.Shovel
	cfg.kg = tonumber(cfg.kg) or 100
	cfg.speed = tonumber(cfg.speed) or 0.5
	if cfg.speed < 0.01 then cfg.speed = 0.01 end
	if type(cfg.plants) ~= "table" then cfg.plants = {} end
	local body, left = _H.fruitCard("Shovel Fruit", _H.Descs.Shovel, 4)
	_H.autoSwitch(left, "", function() return cfg.enabled end, function(v) cfg.enabled = v end, 2)
	local r = _H.makeRow(body, 1, 32)
	_H.makeMultiSelect(r, {
		options = function() return _H.scanFarmPlants() end,
		width = 250,
		placeholder = "Select Plants",
		order = 1,
		get = function() return cfg.plants end,
		set = function(v) cfg.plants = v end,
	})
	_H.makeInput(r, 60, function() return cfg.kg end, function(v) cfg.kg = v end, 2, true)
	_H.makeButton(r, "Scan Farm", 96, _H.Theme.accent3, function()
		local list = _H.scanFarmPlants()
		_H.setStatus((("Plants in Farm: %d%s"):format(#list, #list > 0 and (" — " .. table.concat(list, ", ")) or "")))
	end, 3)
	_H.scanFarmPlants()
	local speedRow = _H.makeRow(body, 2, 32)
	_H.makeCaption(speedRow, "Speed", 1)
	local speedBox = _H.makeInput(speedRow, 60, function() return cfg.speed end, function(v)
		cfg.speed = math.max(0.01, tonumber(v) or 0.5)
	end, 2, true)
	_H.removeEvent = nil
	_H.getRemoveEvent = function()
		if _H.removeEvent and _H.removeEvent.Parent then return _H.removeEvent end
		local ok, ev = pcall(function() return _H.Events:WaitForChild("Remove_Item", 5) end)
		if ok then _H.removeEvent = ev end
		return _H.removeEvent
	end
	task.spawn(function()
		while true do
			if cfg.enabled and type(cfg.plants) == "table" and #cfg.plants > 0 then
				local ok, err = pcall(function()
					local farms = _H.Lists.Own.farms()
					if #farms == 0 then return end
	_H.makeButton(r, "Teleport", 78, _H.Theme.accent, function()
		local picks = cfg.plants
		if type(picks) ~= "table" or #picks == 0 then
			_H.setStatus("Teleport: piliin muna yung plant sa Select Plants")
			return
		end
		local name = picks[1]
		local plant = _H.closestPlantOf(name)
		local pos = plant and _H.pivotPosition(plant)
		if not pos then
			_H.setStatus("Teleport: walang " .. tostring(name) .. " sa garden mo")
			return
		end
		local okT = _H.Lists.Own.tp(pos, name)
		if okT then
			_H.setStatus("Teleport: nasa " .. tostring(name))
			print("[hub] shovel teleport to " .. tostring(name))
		end
	end, 4)
					local ev = _H.getRemoveEvent()
					if not ev then return end
					local want = {}
					for _, n in ipairs(cfg.plants) do want[n] = true end
					local minKg = tonumber(cfg.kg) or 100
					local speed = math.max(0.01, tonumber(cfg.speed) or 0.5)
					for _, farm in ipairs(farms) do
						if not cfg.enabled then break end
						local important = farm:FindFirstChild("Important")
						local plants = important and important:FindFirstChild("Plants_Physical")
						if plants then
							for _, tree in ipairs(plants:GetChildren()) do
								if not cfg.enabled then break end
								if want[tree.Name] and (tree:IsA("Model") or tree:IsA("BasePart")) then
									local fruitsFolder = tree:FindFirstChild("Fruits")
									if fruitsFolder then
										for _, fruit in ipairs(fruitsFolder:GetChildren()) do
											if not cfg.enabled then break end
											if fruit ~= tree and (fruit:IsA("Model") or fruit:IsA("BasePart")) and fruit:GetAttribute("Favorited") ~= true then
												local weightVal = nil
												local weightObj = fruit:FindFirstChild("Weight")
												if weightObj and typeof(weightObj.Value) == "number" then weightVal = weightObj.Value end
												if weightVal == nil then
													local wAttr = fruit:GetAttribute("Weight")
													if type(wAttr) == "number" then weightVal = wAttr end
												end
												if weightVal ~= nil and weightVal < minKg then
													ev:FireServer(fruit)
													task.wait(speed)
												end
											end
										end
									end
								end
							end
						end
					end
				end)
				if not ok then print("[hub] shovel error: " .. tostring(err)) end
			end
			task.wait(0.4)
		end
	end)
end
do
	local cfg = _H.Config.FruitMethod.Sync
	cfg.timeToSync = tonumber(cfg.timeToSync) or 60
	if cfg.timeToSync < 1 then cfg.timeToSync = 1 end
	cfg.triceWait = tonumber(cfg.triceWait) or 75
	if cfg.triceWait < 1 then cfg.triceWait = 1 end
	if type(cfg.pick) ~= "table" then cfg.pick = {} end
	if type(cfg.cdBase) ~= "table" then cfg.cdBase = {} end
	if cfg.autoPlay == nil then cfg.autoPlay = false end
	_H.AUTOPLAY_RESET_WAIT = 7 -- seconds hintay pagkatapos mag fire bago ulitin (reset ng cooldown)
	_H.syncRunning = false
	_H.setSyncSwitch = nil
	_H.setLowestDisplay = function() end
	_H.setHighestDisplay = function() end
	_H.PetsService = nil
	local okPS, ps = pcall(function() return _H.Events:WaitForChild("PetsService", 10) end)
	if okPS and ps then _H.PetsService = ps end
	if not _H.PetsService then
		local okF, f = pcall(function() return _H.Events:FindFirstChild("PetsService") end)
		if okF then _H.PetsService = f end
	end
	if not _H.PetsService then
		print("[hub] Place Pet: walang PetsService sa GameEvents")
	end
	_H.ABILITY_EXACT = {
		"PetAbility", "UsePetAbility", "ActivatePetAbility", "TriggerPetAbility", "PetPassive",
		"SyncPetAbility", "PetAbilitySync", "UseAbility", "ActivateAbility", "TriggerAbility", "PetAbilities",
	}
	_H.findPetEvent = function(exact, mustHave, anyOf)
		if not _H.Events then return nil, nil, {} end
		local allNames = {}
		local ok, kids = pcall(function() return _H.Events:GetChildren() end)
		if not ok or type(kids) ~= "table" then return nil, nil, allNames end
		local byLow = {}
		for _, c in ipairs(kids) do
			byLow[string.lower(c.Name)] = c
			table.insert(allNames, c.Name)
		end
		for _, nm in ipairs(exact) do
			local c = byLow[string.lower(nm)]
			if c and (c:IsA("RemoteEvent") or c:IsA("RemoteFunction") or c:IsA("BindableEvent")) then
				return c, c.Name, allNames
			end
		end
		local cands = {}
		for _, c in ipairs(kids) do
			if c:IsA("RemoteEvent") or c:IsA("RemoteFunction") or c:IsA("BindableEvent") then
				local low = string.lower(c.Name)
				local has = true
				if mustHave then
					for _, k in ipairs(mustHave) do
						if not string.find(low, k, 1, true) then has = false break end
					end
				end
				if has and anyOf then
					local any = false
					for _, k in ipairs(anyOf) do
						if string.find(low, k, 1, true) then any = true break end
					end
					if not any then has = false end
				end
				if has then table.insert(cands, c) end
			end
		end
		table.sort(cands, function(a, b) return #tostring(a.Name) < #tostring(b.Name) end)
		if #cands > 0 then return cands[1], cands[1].Name, allNames end
		return nil, nil, allNames
	end
	_H.firePetEvent = function(ev, arg)
		if not ev then return false, "no event" end
		local ok, err
		if ev:IsA("RemoteEvent") then
			if arg ~= nil then ok, err = pcall(function() ev:FireServer(arg) end)
			else ok, err = pcall(function() ev:FireServer() end) end
		elseif ev:IsA("RemoteFunction") then
			if arg ~= nil then ok, err = pcall(function() ev:InvokeServer(arg) end)
			else ok, err = pcall(function() ev:InvokeServer() end) end
		elseif ev:IsA("BindableEvent") then
			if arg ~= nil then ok, err = pcall(function() ev:Fire(arg) end)
			else ok, err = pcall(function() ev:Fire() end) end
		else
			return false, "unsupported"
		end
		return ok and true or false, err
	end
	_H.spawnCFrame = function(index)
		local char = _H.player.Character
		local root = char and char:FindFirstChild("HumanoidRootPart")
		local basePos = root and root.Position or Vector3.new(-35, 0.135526657, -80)
		return CFrame.new(basePos.X + (index * 2), 0.13552665710449219, basePos.Z)
	end
	_H.uuidBraced = function(u)
		local t = string.lower(tostring(u or ""))
		t = string.gsub(t, "^{", "")
		t = string.gsub(t, "}$", "")
		return "{" .. t .. "}"
	end
	_H.parseSecondsText = function(txt)
		local t = tostring(txt or "")
		if t == "" then return nil end
		local up = string.upper(t)
		if string.find(up, "READY", 1, true) then return 0 end
		local mm, ss = string.match(t, "(%d+)%s*:%s*(%d%d)%s*[mM]")
		if mm then return tonumber(mm) * 60 + tonumber(ss) end
		local m1, s1 = string.match(t, "(%d+)%s*[mM]%s*(%d+)")
		if m1 then return tonumber(m1) * 60 + tonumber(s1) end
		local s2 = string.match(t, "(%d+)%s*[sS]")
		if s2 then return tonumber(s2) end
		local m2 = string.match(t, "(%d+)%s*[mM]")
		if m2 then return tonumber(m2) * 60 end
		local plain = string.match(t, "^%s*(%d+%.?%d*)%s*$")
		if plain then return tonumber(plain) end
		return nil
	end
	_H.frameCooldownSlots = function(frame)
		if not frame then return nil, nil end
		local okK, kids = pcall(function() return frame:GetDescendants() end)
		if not okK or type(kids) ~= "table" then return nil, nil end
		local s1, s2 = nil, nil
		for _, c in ipairs(kids) do
			if c.ClassName == "TextLabel" and string.upper(tostring(c.Name)) == "COOLDOWN_NAME" then
				local v = _H.parseSecondsText(c.Text)
				if v ~= nil then
					local pn = string.upper(tostring(c.Parent and c.Parent.Name or ""))
					if string.find(pn, "COOLDOWN_2", 1, true) then
						if s2 == nil then s2 = v end
					else
						if s1 == nil then s1 = v end
					end
				end
			end
		end
		return s1, s2
	end
	_H.frameCooldownRaw = function(frame)
		if not frame then return "no frame" end
		local okK, kids = pcall(function() return frame:GetDescendants() end)
		if not okK or type(kids) ~= "table" then return "?" end
		local t = {}
		for _, c in ipairs(kids) do
			if c.ClassName == "TextLabel" and string.upper(tostring(c.Name)) == "COOLDOWN_NAME" then
				table.insert(t, tostring(c.Parent and c.Parent.Name or "?") .. "=" .. tostring(c.Text))
			end
		end
		return table.concat(t, " | ")
	end
	_H.findPetFrame = function(uuid)
		local lowUuid = string.lower(tostring(uuid or ""))
		local pg = _H.player:FindFirstChild("PlayerGui")
		if not pg then return nil end
		local root = pg:FindFirstChild("ActivePetUI") or pg
		local okD, desc = pcall(function() return root:GetDescendants() end)
		if not okD or type(desc) ~= "table" then return nil end
		local pat = "{" .. lowUuid .. "}"
		for _, d in ipairs(desc) do
			local nm = string.lower(tostring(d.Name))
			if nm == pat or nm == lowUuid then return d end
		end
		return nil
	end
	_H.guiShown = function(obj)
		local cur = obj
		while cur do
			local okV, v = pcall(function() return cur.Visible end)
			if okV and v == false then return false end
			cur = cur.Parent
		end
		return true
	end
	_H.petListOpenerButtons = function()
		local out = {}
		local pg = _H.player:FindFirstChild("PlayerGui")
		if not pg then return out end
		local ui = pg:FindFirstChild("ActivePetUI")
		if not ui then return out end
		local okD, desc = pcall(function() return ui:GetDescendants() end)
		if not okD or type(desc) ~= "table" then return out end
		for _, d in ipairs(desc) do
			if d.Name == "OPEN_BUTTON" and d:IsA("TextLabel") then
				local par = d.Parent
				local btn = par and par:FindFirstChild("SENSOR")
				if btn and btn:IsA("TextButton") and _H.guiShown(d) then
					table.insert(out, { btn = btn, label = d })
				end
			end
		end
		return out
	end
	_H.fireGuiClick = function(btn)
		if type(firesignal) ~= "function" then return false end
		local names = { "MouseButton1Click", "Activated", "MouseButton1Down", "MouseButton1Up" }
		if type(getconnections) == "function" then
			for _, sn in ipairs(names) do
				local okS, sig = pcall(function() return btn[sn] end)
				if okS and sig then
					local okG, conns = pcall(getconnections, sig)
					if okG and type(conns) == "table" and #conns > 0 then
						return pcall(firesignal, sig)
					end
				end
			end
			return false
		end
		local okS, sig = pcall(function() return btn.MouseButton1Click end)
		if okS and sig then return pcall(firesignal, sig) end
		return false
	end
	_H.ensurePetListOpen = function()
		local btns = _H.petListOpenerButtons()
		if #btns == 0 then
			print("[hub] pet list opener: wala sa PlayerGui.ActivePetUI")
			return false
		end
		local clicked = 0
		for _, o in ipairs(btns) do
			if string.find(tostring(o.label.Text or ""), "<", 1, true) then
				if _H.fireGuiClick(o.btn) then
					clicked = clicked + 1
					task.wait(0.3)
					local stillClosed = false
					for _, o2 in ipairs(_H.petListOpenerButtons()) do
						if string.find(tostring(o2.label.Text or ""), "<", 1, true) then stillClosed = true end
					end
					if not stillClosed then break end
				end
			end
		end
		print("[hub] pet list force-open: clicked " .. tostring(clicked) .. " / openers " .. tostring(#btns))
		return clicked > 0
	end
	_H.closePetList = function()
		for _, o in ipairs(_H.petListOpenerButtons()) do
			if string.find(tostring(o.label.Text or ""), ">", 1, true) then _H.fireGuiClick(o.btn) end
		end
	end
	_H.petListIsClosed = function()
		local btns = _H.petListOpenerButtons()
		if #btns == 0 then return nil end
		for _, o in ipairs(btns) do
			if string.find(tostring(o.label.Text or ""), "<", 1, true) then return true end
		end
		return false
	end
	_H.reopenPetListIfClosed = function()
		local btns = _H.petListOpenerButtons()
		if #btns == 0 then return false end
		for _, o in ipairs(btns) do
			if string.find(tostring(o.label.Text or ""), "<", 1, true) then
				if _H.fireGuiClick(o.btn) then return true end
			end
		end
		return false
	end
	_H.readAbilitySeconds = function(uuid)
		local s1, s2 = _H.frameCooldownSlots(_H.findPetFrame(uuid))
		local cd = s1
		if cd == nil then cd = s2 end
		if cd ~= nil then return cd end
		local lowUuid = string.lower(tostring(uuid or ""))
		local ps = workspace:FindFirstChild("PetsPhysical")
		if ps then
			for _, m in ipairs(ps:GetChildren()) do
				local okA, attrs = pcall(function() return m:GetAttributes() end)
				if okA and type(attrs) == "table" then
					local mu, best = nil, nil
					for k, v in pairs(attrs) do
						local lk = string.lower(tostring(k))
						if lk == "uuid" and type(v) == "string" then
							mu = string.lower(string.match(v, "(%x+%-%x+%-%x+%-%x+%-%x+)") or v)
						elseif type(v) == "number" then
							if string.find(lk, "cooldown", 1, true) or string.find(lk, "ability", 1, true) or string.find(lk, "passive", 1, true) then
								best = v
							end
						end
					end
					if mu == lowUuid and best then return best end
				end
			end
		end
		return nil
	end
	_H.fmtSecs = function(sec)
		sec = math.max(0, math.floor((tonumber(sec) or 0) + 0.5))
		return string.format("%d:%02d", math.floor(sec / 60), sec % 60)
	end
	_H.farmEquippedUuids = function()
		local out = {}
		local root = workspace:FindFirstChild("PetsPhysical")
		if not root then return out end
		local okK, kids = pcall(function() return root:GetChildren() end)
		if not okK or type(kids) ~= "table" then return out end
		for _, m in ipairs(kids) do
			local okA, attrs = pcall(function() return m:GetAttributes() end)
			if okA and type(attrs) == "table" then
				for kk, v in pairs(attrs) do
					if string.lower(tostring(kk)) == "uuid" and type(v) == "string" then
						local u = string.match(v, "(%x+%-%x+%-%x+%-%x+%-%x+)")
						if u then table.insert(out, string.lower(u)) end
						break
					end
				end
			end
		end
		return out
	end
	_H.placePetEntries = function(force)
		local out, seen = {}, {}
		for _, e in ipairs(_H.scanInventoryPetEntries(force)) do
			if not seen[e.key] then seen[e.key] = true table.insert(out, e) end
		end
		for _, e in ipairs(_H.scanFarmPetEntries(force)) do
			if not seen[e.key] then seen[e.key] = true table.insert(out, e) end
		end
		for _, u in ipairs(_H.farmEquippedUuids()) do
			if not seen[u] then
				seen[u] = true
				table.insert(out, { key = u, label = "Pet " .. string.sub(u, 1, 8), species = "?", age = nil })
			end
		end
		for _, e in ipairs(out) do e.label = string.gsub(e.label, "%s+#%d+$", "") end
		table.sort(out, function(a, b)
			if a.species ~= b.species then return a.species < b.species end
			if (a.age or 0) ~= (b.age or 0) then return (a.age or 0) < (b.age or 0) end
			return a.key < b.key
		end)
		local counts, n = {}, {}
		for _, e in ipairs(out) do counts[e.label] = (counts[e.label] or 0) + 1 end
		for _, e in ipairs(out) do
			if counts[e.label] > 1 then
				n[e.label] = (n[e.label] or 0) + 1
				e.label = e.label .. " #" .. tostring(n[e.label])
			end
		end
		return out
	end
	_H.placePetKeys = function()
		local keys = {}
		for _, e in ipairs(_H.placePetEntries(true)) do table.insert(keys, e.key) end
		return keys
	end
	_H.placePetLabelOf = function(key)
		for _, e in ipairs(_H.placePetEntries()) do
			if e.key == key then return e.label end
		end
		if _H.looksLikeUuid(tostring(key or "")) then return "?" end
		return tostring(key)
	end
	_H.cleanPlacePetPick = function(list)
		if type(list) ~= "table" then return {} end
		local entries = _H.placePetEntries()
		if #entries == 0 then return list end
		local valid, bySpecies, byLabel, out = {}, {}, {}, {}
		for _, e in ipairs(entries) do
			valid[e.key] = true
			bySpecies[e.species] = bySpecies[e.species] or {}
			table.insert(bySpecies[e.species], e.key)
			byLabel[e.label] = e.key
			byLabel[string.lower(e.label)] = e.key
			if e.age then byLabel[e.species .. " " .. tostring(e.age)] = e.key end
		end
		for _, v in ipairs(list) do
			local low = string.lower(tostring(v))
			local bare = string.match(low, "^{(.-)}$") or low
			if valid[bare] then
				if not table.find(out, bare) then table.insert(out, bare) end
			elseif byLabel[tostring(v)] or byLabel[low] then
				local bk = byLabel[tostring(v)] or byLabel[low]
				if not table.find(out, bk) then table.insert(out, bk) end
			elseif bySpecies[tostring(v)] then
				for _, k in ipairs(bySpecies[tostring(v)]) do
					if not table.find(out, k) then table.insert(out, k) end
				end
			end
		end
		return out
	end
	_H.toolCdOf = function(uuid)
		local low = string.lower(tostring(uuid or ""))
		if low == "" then return nil end
		local roots = { _H.player:FindFirstChildOfClass("Backpack"), _H.player.Character }
		for _, root in ipairs(roots) do
			if root then
				local okK, kids = pcall(function() return root:GetChildren() end)
				if okK and type(kids) == "table" then
					for _, d in ipairs(kids) do
						if (d:IsA("Tool") or d:IsA("Model")) and _H.invIsPetTool(d) then
							local u = _H.invPetUuidOf(d)
							if u and string.lower(tostring(u)) == low then
								local attrs = _H.invPetAttr(d)
								local best = nil
								for k, v in pairs(attrs) do
									if type(v) == "number" and v > 0 then
										local lk = string.lower(tostring(k))
										if string.find(lk, "cooldown", 1, true) or string.find(lk, "ability", 1, true) or string.find(lk, "passive", 1, true) then
											if best == nil or v > best then best = v end
										end
									end
								end
								if best then return best end
							end
						end
					end
				end
			end
		end
		return nil
	end
	_H.probeCatCd = function(r, slot)
		pcall(function() _H.PetsService:FireServer("EquipPet", _H.uuidBraced(r.uuid), _H.spawnCFrame(slot)) end)
		local sec = nil
		local t0 = os.clock()
		while cfg.enabled and (os.clock() - t0) < 2.5 do
			sec = _H.readAbilitySeconds(r.uuid)
			if sec then break end
			task.wait(0.15)
		end
		local okR, raw = pcall(function() return _H.frameCooldownRaw(_H.findPetFrame(r.uuid)) end)
		if okR then print("[hub] Place Pet cd raw " .. tostring(r.label) .. ": " .. tostring(raw)) end
		pcall(function() _H.PetsService:FireServer("UnequipPet", _H.uuidBraced(r.uuid)) end)
		task.wait(0.15)
		return sec
	end
	_H.startPlacePet = function()
		if _H.syncRunning or not cfg.enabled then return end
		local picks = _H.cleanPlacePetPick(cfg.pick)
		if #picks == 0 then
			_H.setStatus("Place Pet: wala pang napiling pet — piliin sa Select Pet")
			if _H.setSyncSwitch then _H.setSyncSwitch(false) end
			return
		end
		if not _H.PetsService then
			_H.setStatus("Place Pet: walang PetsService sa GameEvents")
			if _H.setSyncSwitch then _H.setSyncSwitch(false) end
			return
		end
		_H.syncRunning = true
		task.spawn(function()
			local autoAgain = false
			local ok, err = pcall(function()
				local entries = _H.placePetEntries(true)
				local wanted = {}
				for _, k in ipairs(picks) do wanted[k] = true end
				local chosen = {}
				for _, e in ipairs(entries) do
					if wanted[e.key] then table.insert(chosen, { uuid = e.key, label = e.label, species = e.species }) end
				end
				if #chosen == 0 then
					_H.setStatus("Place Pet: walang tumugmang pet sa Backpack o Farm — Scan Pet ulit")
					return
				end
				local trice, cats = nil, {}
				for _, r in ipairs(chosen) do
					if (not trice) and string.find(string.lower(tostring(r.species or r.label or "")), "triceratops", 1, true) then
						trice = r
					else
						table.insert(cats, r)
					end
				end
				local limit = trice and 7 or 8
				if #cats > limit then
					for k = #cats, limit + 1, -1 do
						print("[hub] Place Pet: sobra sa 8/8 — hindi isasama si " .. tostring(cats[k].label))
						table.remove(cats, k)
					end
				end
				local function equipPet(r, idx)
					pcall(function() _H.PetsService:FireServer("EquipPet", _H.uuidBraced(r.uuid), _H.spawnCFrame(idx)) end)
				end
				local function unequipPet(r)
					pcall(function() _H.PetsService:FireServer("UnequipPet", _H.uuidBraced(r.uuid)) end)
				end
				for _, u in ipairs(_H.farmEquippedUuids()) do
					if not cfg.enabled then break end
					pcall(function() _H.PetsService:FireServer("UnequipPet", _H.uuidBraced(u)) end)
					task.wait(0.08)
				end
				task.wait(0.15)
				if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
				local scanOrder = {}
				if trice then table.insert(scanOrder, trice) end
				for _, r in ipairs(cats) do table.insert(scanOrder, r) end
				local scanAt = {}
				for k, r in ipairs(scanOrder) do
					if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
					equipPet(r, k)
					scanAt[string.lower(tostring(r.uuid))] = os.clock()
					task.wait(0.1)
				end
				task.wait(0.25)
				_H.setStatus("Place Pet: kinukuha original cd...")
				local forcedList = _H.ensurePetListOpen()
				if forcedList then task.wait(0.45) end
				local timed, untimed = {}, {}
				local changed = false
				for _, r in ipairs(cats) do
					local key = string.lower(tostring(r.uuid))
					local elapsed = os.clock() - (scanAt[key] or os.clock())
					local live = _H.readAbilitySeconds(r.uuid)
					local raw = _H.frameCooldownRaw(_H.findPetFrame(r.uuid))
					print(("[hub] Place Pet cd raw %s: %s"):format(tostring(r.label), tostring(raw)))
					local base = nil
					if live and live > 0 then base = live + elapsed end
					if base == nil then
						local t = _H.toolCdOf(r.uuid)
						if t and t > 0 then base = t end
					end
					local saved = tonumber(cfg.cdBase[key])
					local sec, src
					if base and base > 0 then
						sec, src = base, "read"
					elseif saved and saved > 0 then
						sec, src = saved, "saved"
					end
					if sec then
						r.cd = sec
						local nv = math.floor(sec + 0.5)
						if nv ~= saved then
							cfg.cdBase[key] = nv
							changed = true
							print(("[hub] Place Pet cd update: %s %s -> %ss (%s)"):format(tostring(r.label), tostring(saved or "-"), tostring(nv), tostring(src)))
						else
							print(("[hub] Place Pet cd: %s %ss (%s)"):format(tostring(r.label), tostring(nv), tostring(src)))
						end
						table.insert(timed, r)
					else
						print(("[hub] Place Pet cd: %s = ? (walang basa)"):format(tostring(r.label)))
						table.insert(untimed, r)
					end
				end
				if trice then
					local key = string.lower(tostring(trice.uuid))
					local elapsed = os.clock() - (scanAt[key] or os.clock())
					local live = _H.readAbilitySeconds(trice.uuid)
					local saved = tonumber(cfg.triceBase)
					local sec, src
					if live and live > 0 then
						sec, src = live + elapsed, "read"
					elseif saved and saved > 0 then
						sec, src = saved, "saved"
					else
						sec, src = 213, "default"
					end
					trice.cd = sec
					if math.floor(sec + 0.5) ~= saved then
						cfg.triceBase = math.floor(sec + 0.5)
						changed = true
					end
					print(("[hub] Place Pet cd: Triceratops %ss (%s)"):format(tostring(math.floor(sec + 0.5)), tostring(src)))
				end
				if forcedList then _H.closePetList() end
				if changed then _H.saveConfig() end
				if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
				for _, r in ipairs(cats) do
					if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
					unequipPet(r)
					task.wait(0.08)
				end
				task.wait(0.15)
				if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
				table.sort(timed, function(a, b)
					if (a.cd or -1) ~= (b.cd or -1) then return (a.cd or -1) > (b.cd or -1) end
					return tostring(a.label) < tostring(b.label)
				end)
				local highestCd, lowestCd = nil, nil
				local highestLabel, lowestLabel = nil, nil
				if #timed > 0 then
					highestCd, highestLabel = timed[1].cd, timed[1].label
					lowestCd, lowestLabel = timed[#timed].cd, timed[#timed].label
				end
				_H.setHighestDisplay(highestCd, highestLabel)
				_H.setLowestDisplay(lowestCd, lowestLabel)
				if highestCd and lowestCd then
					print(("[hub] Place Pet HighestCD = %ds (%s) | LowestCD = %ds (%s)"):format(math.max(0, math.floor(highestCd + 0.5)), tostring(highestLabel), math.max(0, math.floor(lowestCd + 0.5)), tostring(lowestLabel)))
					_H.setStatus(("Place Pet: HighestCD %ds (%s) -> LowestCD %ds (%s)"):format(math.max(0, math.floor(highestCd + 0.5)), tostring(highestLabel), math.max(0, math.floor(lowestCd + 0.5)), tostring(lowestLabel)))
				end
				local placedAt = {}
				local placeIdx = trice and 1 or 0
				if trice then
					placedAt[string.lower(tostring(trice.uuid))] = scanAt[string.lower(tostring(trice.uuid))] or os.clock()
				end
				local function place(r)
					placeIdx = placeIdx + 1
					equipPet(r, placeIdx)
					placedAt[string.lower(tostring(r.uuid))] = os.clock()
				end
				local function remainOf(r)
					local at = placedAt[string.lower(tostring(r.uuid))]
					if at == nil or not r.cd then return nil end
					return math.max(0, r.cd - (os.clock() - at))
				end
				if trice then
					local triceCd = trice.cd or 213
					local waitTo = math.max(1, tonumber(cfg.triceWait) or 75)
					local triceKey = string.lower(tostring(trice.uuid))
					if triceCd > waitTo then
						_H.setStatus(("Place Pet: Triceratops placed — timer %s -> %s"):format(_H.fmtSecs(triceCd), _H.fmtSecs(waitTo)))
						while cfg.enabled do
							local cur = math.max(0, triceCd - (os.clock() - placedAt[triceKey]))
							if cur <= waitTo + 0.05 then break end
							_H.setStatus(("Place Pet: Triceratops %s -> %s"):format(_H.fmtSecs(cur), _H.fmtSecs(waitTo)))
							task.wait(0.1)
						end
						if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
					end
				end
				if #timed > 0 then
					local anchor = timed[1]
					local i = 1
					while i <= #timed do
						if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
						local curCd = timed[i].cd or 0
						local j = i
						while j <= #timed and math.abs((timed[j].cd or 0) - curCd) < 0.75 do j = j + 1 end
						if i > 1 then
							local guard = os.clock() + math.max(5, (anchor.cd or 0) + 5)
							while cfg.enabled do
								local cur = remainOf(anchor)
								if cur == nil or cur <= curCd + 0.05 then break end
								_H.setStatus(("Place Pet sync: %s %s -> next %s (%s)"):format(tostring(anchor.label), _H.fmtSecs(cur), _H.fmtSecs(curCd), tostring(timed[i].label)))
								if os.clock() > guard then break end
								task.wait(0.05)
							end
							if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
						end
						for k = i, j - 1 do
							if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
							local r = timed[k]
							place(r)
							_H.setStatus(("Place Pet %d/%d — %s timer %s"):format(placeIdx, #chosen, tostring(r.label), _H.fmtSecs(r.cd or 0)))
							if k < j - 1 then task.wait(0.1) end
						end
						i = j
					end
				end
				for _, r in ipairs(untimed) do
					if not cfg.enabled then _H.setStatus("Place Pet cancelled") return end
					place(r)
					task.wait(0.1)
				end
				_H.setStatus(("Place Pet: %d/%d placed — timer na lang hinihintay"):format(placeIdx, #chosen))
				_H.setStatus(("Place Pet done — %d/%d placed — OFF"):format(placeIdx, #chosen))
				print(("[hub] Place Pet done — %d/%d placed (timer only)"):format(placeIdx, #chosen))
				if cfg.autoPlay and cfg.enabled then
					local watch = trice or timed[1]
					if watch and placedAt[string.lower(tostring(watch.uuid))] then
						local watchKey = string.lower(tostring(watch.uuid))
						local deadline = placedAt[watchKey] + (watch.cd or 0) + 1.5
						while cfg.enabled and os.clock() < deadline do
							local cur = math.max(0, (watch.cd or 0) - (os.clock() - placedAt[watchKey]))
							_H.setStatus(("AutoPlay: %s ability in %s (timer)"):format(tostring(watch.label), _H.fmtSecs(cur)))
							task.wait(0.1)
						end
						if cfg.enabled then
							print(("[hub] AutoPlay: %s fired (timer %ss) — hintay %ss reset"):format(tostring(watch.label), tostring(math.floor((watch.cd or 0) + 0.5)), tostring(_H.AUTOPLAY_RESET_WAIT)))
						end
					end
					if cfg.enabled then
						local tReset = os.clock()
						while cfg.enabled and (os.clock() - tReset) < _H.AUTOPLAY_RESET_WAIT do
							_H.setStatus(("AutoPlay: reset in %s — susunod na ikot"):format(_H.fmtSecs(_H.AUTOPLAY_RESET_WAIT - (os.clock() - tReset))))
							task.wait(0.1)
						end
						if cfg.enabled then autoAgain = true end
					end
				end
			end)
			if not ok then
				print("[hub] Place Pet error: " .. tostring(err))
				_H.setStatus("Place Pet error: " .. tostring(err))
			end
			_H.syncRunning = false
			if autoAgain and cfg.autoPlay and cfg.enabled then
				task.wait(0.25)
				if cfg.autoPlay and cfg.enabled then
					_H.startPlacePet()
					return
				end
			end
			if _H.setSyncSwitch then _H.setSyncSwitch(false) end
		end)
	end
	local body, left = _H.fruitCard("Place Pet", _H.Descs.Sync, 5)
	local _, swSetter = _H.autoSwitch(left, "", function() return cfg.enabled end, function(v) cfg.enabled = v end, 2, function(on)
		if on then _H.startPlacePet() end
	end)
	_H.setSyncSwitch = swSetter
	_H.autoSwitch(left, "AutoPlay", function() return cfg.autoPlay end, function(v) cfg.autoPlay = v end, 3, function(on)
		if on and cfg.enabled and not _H.syncRunning then _H.startPlacePet() end
	end)
	_H.r0 = _H.makeRow(body, 1, 32)
	_H.makeCaption(_H.r0, "HighestCD", 1)
	_H.highBox = _H.new("TextButton", {
		Size = UDim2.new(0, 64, 0, 30),
		LayoutOrder = 2,
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = false,
		Text = "—",
		Font = Enum.Font.GothamMedium,
		TextSize = 13,
		TextColor3 = _H.Theme.text,
		Parent = _H.r0,
	})
	_H.addCorner(_H.highBox, 8)
	_H.addStroke(_H.highBox, _H.Theme.stroke, 1)
	_H.highDesc = _H.new("TextLabel", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.None,
		LayoutOrder = 2,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 12,
		TextColor3 = _H.Theme.dim,
		TextWrapped = true,
		TextXAlignment = Enum.TextXAlignment.Left,
		Visible = false,
		Text = "HighestCD — the selected pet that has the highest ability cooldown. Example: your selected cats are 65s, 62s, 60s and 58s, so 65s is the HighestCD. After Triceratops reaches Trice (s), the script places this 65s pet first. It waits until that pet's timer drops to 62s, then places the 62s pet — both count down together (62, 61, 60). When they reach 60s, the 60s pet is placed, and when they reach 58s the lowest one joins, so every selected cat uses its ability at the same time. Values are in seconds: 60 = 1:00 (1 minute), 75 = 1:15. This box is read-only: it shows each pet's BASE cooldown, read from the pet list at the start of the run (every selected pet is placed on the Farm for a moment so the cooldown text can be read), not the remaining time.",
		Parent = body,
	})
	_H.highBox.MouseButton1Click:Connect(function()
		local show = not _H.highDesc.Visible
		_H.highDesc.Visible = show
		_H.highDesc.AutomaticSize = show and Enum.AutomaticSize.Y or Enum.AutomaticSize.None
		if show then
			_H.highBox.BackgroundColor3 = _H.Theme.accent
			_H.highBox.TextColor3 = _H.Theme.dark
		else
			_H.highBox.BackgroundColor3 = _H.Theme.panel2
			_H.highBox.TextColor3 = _H.Theme.text
		end
		_H.closeDropdown()
	end)
	local r1 = _H.makeRow(body, 3, 32)
	_H.makeCaption(r1, "LowestCD", 1)
	_H.lowBox = _H.new("TextButton", {
		Size = UDim2.new(0, 64, 0, 30),
		LayoutOrder = 2,
		BackgroundColor3 = _H.Theme.panel2,
		BorderSizePixel = 0,
		AutoButtonColor = false,
		Text = "—",
		Font = Enum.Font.GothamMedium,
		TextSize = 13,
		TextColor3 = _H.Theme.text,
		Parent = r1,
	})
	_H.addCorner(_H.lowBox, 8)
	_H.addStroke(_H.lowBox, _H.Theme.stroke, 1)
	_H.lowDesc = _H.new("TextLabel", {
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.None,
		LayoutOrder = 4,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 12,
		TextColor3 = _H.Theme.dim,
		TextWrapped = true,
		TextXAlignment = Enum.TextXAlignment.Left,
		Visible = false,
		Text = "LowestCD — the selected pet that has the lowest ability cooldown. Example: your selected cats are 65s, 62s and 58s, so 58s is the LowestCD. It is placed last: the script places the highest cooldown pet first, then the next one when the timer reaches the next cd, and so on down to this 58s pet, so every selected cat uses its ability at the same time. Values are in seconds: 60 = 1:00 (1 minute), 75 = 1:15. This box is read-only — it updates when you press Scan Pet or change the selection, and when Place Pet runs.",
		Parent = body,
	})
	_H.lowBox.MouseButton1Click:Connect(function()
		local show = not _H.lowDesc.Visible
		_H.lowDesc.Visible = show
		_H.lowDesc.AutomaticSize = show and Enum.AutomaticSize.Y or Enum.AutomaticSize.None
		if show then
			_H.lowBox.BackgroundColor3 = _H.Theme.accent
			_H.lowBox.TextColor3 = _H.Theme.dark
		else
			_H.lowBox.BackgroundColor3 = _H.Theme.panel2
			_H.lowBox.TextColor3 = _H.Theme.text
		end
		_H.closeDropdown()
	end)
	_H.setHighestDisplay = function(sec, label)
		if sec then
			_H.highBox.Text = tostring(math.max(1, math.floor(sec + 0.5))) .. "s"
		else
			_H.highBox.Text = "—"
		end
	end
	_H.setLowestDisplay = function(sec, label)
		if sec then
			_H.lowBox.Text = tostring(math.max(1, math.floor(sec + 0.5))) .. "s"
		else
			_H.lowBox.Text = "—"
		end
	end
	_H.isTricePet = function(e)
		return string.find(string.lower(tostring((e and (e.species or e.label)) or "")), "triceratops", 1, true) ~= nil
	end
	_H.refreshLowestCd = function()
		local picks = _H.cleanPlacePetPick(cfg.pick)
		if #picks == 0 then
			_H.setHighestDisplay(nil)
			_H.setLowestDisplay(nil)
			_H.setStatus("HighestCD / LowestCD: wala pang napiling pet")
			return
		end
		local entries = _H.placePetEntries()
		local hi, hiLabel, low, lowLabel = nil, nil, nil, nil
		for _, e in ipairs(entries) do
			if table.find(picks, e.key) and not _H.isTricePet(e) then
				local live = _H.readAbilitySeconds(e.key)
				if live == nil then live = _H.toolCdOf(e.key) end
				local k = string.lower(tostring(e.key))
				local base = tonumber(cfg.cdBase[k])
				local sec = base
				if not (sec and sec > 0) then
					sec = (live and live > 0) and live or nil
				end
				print("[hub] CD box " .. tostring(e.label) .. " = " .. tostring(sec) .. "s base=" .. tostring(base) .. " live=" .. tostring(live) .. " raw: " .. tostring(_H.frameCooldownRaw(_H.findPetFrame(e.key))))
				if sec and sec > 0 then
					if hi == nil or sec > hi then hi, hiLabel = sec, e.label end
					if low == nil or sec < low then low, lowLabel = sec, e.label end
				end
			end
		end
		_H.setHighestDisplay(hi, hiLabel)
		_H.setLowestDisplay(low, lowLabel)
		if hi and low then
			_H.setStatus(("HighestCD: %ds — %s | LowestCD: %ds — %s"):format(math.max(1, math.floor(hi + 0.5)), tostring(hiLabel), math.max(1, math.floor(low + 0.5)), tostring(lowLabel)))
			print("[hub] HighestCD = " .. tostring(math.floor(hi + 0.5)) .. "s (" .. tostring(hiLabel) .. ") | LowestCD = " .. tostring(math.floor(low + 0.5)) .. "s (" .. tostring(lowLabel) .. ")")
		else
			_H.setStatus("HighestCD / LowestCD: hindi pa mabasa — lalabas pag pinindot Place Pet")
		end
	end
	_H.r1b = _H.makeRow(body, 5, 32)
	_H.makeCaption(_H.r1b, "Trice (s)", 1)
	_H.triceBox = _H.makeInput(_H.r1b, 64, function() return cfg.triceWait end, function(v)
		cfg.triceWait = math.max(1, math.floor(tonumber(v) or 75))
	end, 2, true)
	local r2 = _H.makeRow(body, 6, 32)
	_H.makeMultiSelect(r2, {
		options = _H.placePetKeys,
		width = 250,
		label = "Place",
		placeholder = "Select Pet",
		search = true,
		labelOf = _H.placePetLabelOf,
		get = function() return _H.cleanPlacePetPick(cfg.pick) end,
		set = function(v) cfg.pick = v end,
		onChange = function() _H.refreshLowestCd() end,
	})
	_H.makeButton(r2, "Scan Pet", 100, _H.Theme.accent3, function()
		local bag = _H.scanInventoryPetEntries(true)
		local farm = _H.scanFarmPetEntries(true)
		local entries = _H.placePetEntries(true)
		local parts = {}
		for _, e in ipairs(entries) do table.insert(parts, e.label) end
		if #entries > 0 then
			_H.setStatus((("Pets: %d (Backpack %d, Farm %d) — %s"):format(#entries, #bag, #farm, table.concat(parts, ", "))))
		else
			_H.setStatus("Pets: 0 — walang nahanap sa Backpack o Farm")
		end
		print("[hub] Place Pet scan: " .. table.concat(parts, " | "))
		_H.refreshLowestCd()
	end, 2)
end
_H.petPage = _H.makePage("Pet")
do
	local cfg = _H.Config.Pet.mutation
	cfg.mode = cfg.mode or "50-60"
	local body = _H.makeCard(_H.petPage, "Pet Mutation — Submit Pet", "Piliin yung pet mo. Bago mag submit may safety check: Age 50-60 lang o Age 500+ only — bawal ang 499 pababa. Yung totoong submit ay idadagdag pa (GUI muna).", 1)
	_H.updateCheck = nil
	local r1 = _H.makeRow(body, 1, 32)
	_H.makeButton(r1, "SCAN PETS", 100, _H.Theme.accent3, function()
		local list = _H.scanPets()
		_H.setStatus(("pets mo: %d%s"):format(#list, #list > 0 and (" — " .. table.concat(list, ", ")) or ""))
	end, 1)
	_H.makeMultiSelect(r1, {
		options = _H.scanPets,
		width = 250,
		label = "Pet",
		placeholder = "Select Pet",
		search = true,
		get = function() return _H.cleanPetPick(cfg.pet) end,
		set = function(v) cfg.pet = v end,
		onChange = function()
			if _H.updateCheck then _H.updateCheck() end
		end,
	})
	_H.btn60, _H.btn500 = nil
	_H.paintMode = function()
		local m = cfg.mode
		if _H.btn60 then
			_H.btn60.BackgroundColor3 = (m == "50-60") and _H.Theme.accent or _H.Theme.panel2
			_H.btn60.TextColor3 = (m == "50-60") and _H.Theme.dark or _H.Theme.text
		end
		if _H.btn500 then
			_H.btn500.BackgroundColor3 = (m == "500+") and _H.Theme.accent or _H.Theme.panel2
			_H.btn500.TextColor3 = (m == "500+") and _H.Theme.dark or _H.Theme.text
		end
	end
	local r2 = _H.makeRow(body, 2, 32)
	_H.makeCaption(r2, "Safety", 1)
	_H.btn60 = _H.makeButton(r2, "Age 50-60", 100, _H.Theme.panel2, function()
		cfg.mode = "50-60"
		_H.saveConfig()
		_H.paintMode()
		_H.setStatus("Pet Mutation safety: Age 50-60 lang")
		if _H.updateCheck then _H.updateCheck() end
	end, 1)
	_H.btn500 = _H.makeButton(r2, "Age 500+ only", 116, _H.Theme.panel2, function()
		cfg.mode = "500+"
		_H.saveConfig()
		_H.paintMode()
		_H.setStatus("Pet Mutation safety: 500+ only — bawal kahit 499")
		if _H.updateCheck then _H.updateCheck() end
	end, 2)
	_H.paintMode()
	local r3 = _H.makeRow(body, 3, 32)
	_H.makeCaption(r3, "Age 50-60", 1)
	_H.makeStepper(r3, 50, 60, cfg.ageStepper or 60, 1, function(v)
		cfg.ageStepper = v
		if _H.updateCheck then _H.updateCheck() end
	end, 2)
	_H.new("TextLabel", {
		Size = UDim2.new(0, 210, 1, 0),
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 11,
		TextColor3 = _H.Theme.dim,
		Text = "- / + maliit — 50 pababa, 60 pataas",
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = r3,
	})
	_H.checkLbl = _H.new("TextLabel", {
		Size = UDim2.new(1, 0, 0, 18),
		LayoutOrder = 4,
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamMedium,
		TextSize = 12,
		TextColor3 = _H.Theme.accent,
		Text = "",
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = body,
	})
	_H.updateCheck = function()
		local picks = _H.cleanPetPick(cfg.pet)
		if type(picks) ~= "table" or #picks == 0 then
			_H.checkLbl.Text = "wala pang napiling pet"
			_H.checkLbl.TextColor3 = _H.Theme.dim
			return false, "walang pet"
		end
		local ages = {}
		for _, lb in ipairs(picks) do
			local a = _H.petAgesFor(lb)
			if #a == 0 then
				_H.checkLbl.Text = "hindi nakita yung age ng pet — SCAN PETS ulit"
				_H.checkLbl.TextColor3 = _H.Theme.accent2
				return false, "walang age"
			end
			for _, v in ipairs(a) do table.insert(ages, v) end
		end
		table.sort(ages)
		local maxAge = cfg.ageStepper or 60
		local okAge = nil
		for _, age in ipairs(ages) do
			if cfg.mode == "500+" then
				if age >= 500 then okAge = age end
			elseif age >= 50 and age <= maxAge then
				okAge = age
			end
		end
		local ageStr = table.concat(ages, ",")
		if okAge == nil then
			_H.checkLbl.Text = (cfg.mode == "500+" and ("BAWAL: age %s — kailangan 500+ lang"):format(ageStr)
				or ("BAWAL: age %s — kailangan 50-%d lang"):format(ageStr, maxAge))
			_H.checkLbl.TextColor3 = _H.Theme.red
			return false, ("bawal: age " .. ageStr)
		end
		_H.checkLbl.Text = (cfg.mode == "500+" and ("OK: age %s (500+)"):format(tostring(okAge))
			or ("OK: age %s (50-%d)"):format(tostring(okAge), maxAge))
		_H.checkLbl.TextColor3 = _H.Theme.accent
		return true, "ok"
	end
	_H.r5 = _H.makeRow(body, 5, 32)
	_H.makeButton(_H.r5, "SUBMIT PET (soon)", 135, _H.Theme.accent2, function()
		local ok2, why = _H.updateCheck()
		if not ok2 then
			_H.setStatus("hindi isusubmit — " .. tostring(why))
			return
		end
		_H.setStatus(("[stub] Pet Mutation submit: %s — script wala pa"):format(table.concat(type(cfg.pet) == "table" and cfg.pet or {}, ",")))
	end, 1)
	_H.makeToggle(body, "Pet Mutation AUTO (kapag pumasa sa safety)", function() return cfg.enabled end, function(v) cfg.enabled = v end, 6)
	_H.updateCheck()
end
do
	local body = _H.makeCard(_H.petPage, "Auto Feed All", "Lahat ng pets na nasa Farm, papakainin lang kapag ubos na hunger bar (0).", 2)
	_H.makeToggle(body, "Auto Feed ALL", function() return _H.Config.Pet.autoFeed end, function(v) _H.Config.Pet.autoFeed = v end, 1)
end
_H.craftPage = _H.makePage("Craft")
do
	local cfg = _H.Config.Craft
	local body = _H.makeCard(_H.craftPage, "Auto Craft", "Piliin yung mga item na i-craft (multi-select, may search). Pwede magdagdag ng custom name kung wala sa list. Keep Craft = kahit tapos na, i-craft pa din. Auto Claim = kunin agad pag na-crafted na.", 1)
	local function allNames()
		local out = {}
		for _, n in ipairs(_H.Lists.Craft) do table.insert(out, n) end
		if cfg.extraNames then
			for _, n in ipairs(cfg.extraNames) do
				if not table.find(out, n) then table.insert(out, n) end
			end
		end
		return out
	end
	local r1 = _H.makeRow(body, 1, 32)
	_H.makeCaption(r1, "Craft", 1)
	_H.makeMultiSelect(r1, {
		options = allNames,
		width = 330,
		placeholder = "select mga i-craft...",
		get = function() return cfg.names end,
		set = function(v) cfg.names = v end,
	})
	local r2 = _H.makeRow(body, 2, 32)
	_H.makeCaption(r2, "Add name", 1)
	_H.addBox = _H.makeInput(r2, 180, function() return "" end, function() end, 2, false)
	_H.addBox.PlaceholderText = "item name..."
	_H.makeButton(r2, "ADD", 60, _H.Theme.accent3, function()
		local nm = _H.addBox.Text
		if nm == nil or nm == "" then
			_H.setStatus("type muna yung name sa box")
			return
		end
		cfg.extraNames = cfg.extraNames or {}
		if not table.find(cfg.extraNames, nm) then table.insert(cfg.extraNames, nm) end
		_H.saveConfig()
		_H.setStatus("added sa craft list: " .. nm)
		_H.addBox.Text = ""
	end, 3)
	_H.makeToggle(body, "Keep Craft (kahit tapos na, craft pa din)", function() return cfg.keepCraft end, function(v) cfg.keepCraft = v end, 3)
	_H.makeToggle(body, "Auto Claim ng na crafted", function() return cfg.autoClaim end, function(v) cfg.autoClaim = v end, 4)
	_H.makeToggle(body, "AutoCraft AUTO", function() return cfg.enabled end, function(v) cfg.enabled = v end, 5)
	local r3 = _H.makeRow(body, 6, 32)
	_H.makeButton(r3, "CRAFT NOW (soon)", 130, _H.Theme.accent2, function()
		local names = cfg.names or {}
		if #names == 0 then
			_H.setStatus("wala pang napiling i-craft — pindutin yung select")
			return
		end
		_H.setStatus(("[stub] craft: %s | keep=%s claim=%s — script wala pa"):format(table.concat(names, ", "), tostring(cfg.keepCraft), tostring(cfg.autoClaim)))
	end, 1)
end
do
	local body = _H.makeCard(_H.craftPage, "Event Crafting  ----", "Wala pa — walang crafting event ngayon. Pag may event craft, lalagyan din ito ng select + keep craft + auto claim.", 2)
	_H.new("TextLabel", {
		Size = UDim2.new(1, 0, 0, 20),
		LayoutOrder = 1,
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 13,
		TextColor3 = _H.Theme.dim,
		Text = "----  walang crafting event  ----",
		Parent = body,
	})
end
_H.playerPage = _H.makePage("Player")
do
	local cfg = _H.Config.Player
	local body = _H.makeCard(_H.playerPage, "Movement", "Noclip = dadaan sa mga bagay yung character mo. Noclipcam = gaya ng Infinite Yield — camera mo tagos sa kahit anong bagay (wall, lupa, kahit ano), normal pa rin zoom, mouse at follow mo, at hindi nagagalaw yung character.", 1)
	_H.makeToggle(body, "Noclip", function() return cfg.noclip end, function(v) cfg.noclip = v end, 1)
	_H.makeToggle(body, "Noclipcam", function() return cfg.noclipcam end, function(v) cfg.noclipcam = v end, 2)
end
do
	local cfg = _H.Config.Player
	local body = _H.makeCard(_H.playerPage, "Speed", "I-type yung number, auto-save pag pindot mo sa labas ng box. Naka-detect yung normal walkspeed/jumppower ng laro — yun ang ibinabalik ng Reset.", 2)
	_H.normLbl = _H.new("TextLabel", {
		Size = UDim2.new(1, 0, 0, 16),
		LayoutOrder = 1,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 11,
		TextColor3 = _H.Theme.dim,
		Text = ("normal ng laro: walk %s · jump %s"):format(_H.fmt(_H.Normal.walk), _H.fmt(_H.Normal.jump)),
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = body,
	})
	task.spawn(function()
		while _H.normLbl and _H.normLbl.Parent do
			_H.normLbl.Text = ("normal ng laro: walk %s · jump %s"):format(_H.fmt(_H.Normal.walk), _H.fmt(_H.Normal.jump))
			task.wait(1)
		end
	end)
	local r1 = _H.makeRow(body, 2, 32)
	_H.makeCaption(r1, "Walkspeed", 1)
	_H.wsBox = _H.makeInput(r1, 80, function() return cfg.walkspeed end, function(v) cfg.walkspeed = math.clamp(v, 0, 1000) end, 2, true)
	_H.makeButton(r1, "RESET", 70, _H.Theme.red, function()
		cfg.walkspeed = _H.Normal.walk
		_H.saveConfig()
		_H.wsBox.Text = _H.fmt(_H.Normal.walk)
		_H.setStatus("walkspeed reset sa normal: " .. _H.fmt(_H.Normal.walk))
	end, 3)
	local r2 = _H.makeRow(body, 3, 32)
	_H.makeCaption(r2, "JumpPower", 1)
	_H.jpBox = _H.makeInput(r2, 80, function() return cfg.jumppower end, function(v) cfg.jumppower = math.clamp(v, 0, 1000) end, 2, true)
	_H.makeButton(r2, "RESET", 70, _H.Theme.red, function()
		cfg.jumppower = _H.Normal.jump
		_H.saveConfig()
		_H.jpBox.Text = _H.fmt(_H.Normal.jump)
		_H.setStatus("jumppower reset sa normal: " .. _H.fmt(_H.Normal.jump))
	end, 3)
end
do
	local cfg = _H.Config.Player
	local body = _H.makeCard(_H.playerPage, "Camera / Visuals", "Nofog, Fullbright, Low Quality (para mas smooth), Anti-AFK at FOV ng camera.", 3)
	_H.makeToggle(body, "NoFog", function() return cfg.nofog end, function(v) cfg.nofog = v end, 1)
	_H.makeToggle(body, "Fullbright", function() return cfg.fullbright end, function(v) cfg.fullbright = v end, 2)
	_H.makeToggle(body, "Low Quality (less particles)", function() return cfg.lowQuality end, function(v) cfg.lowQuality = v end, 3)
	_H.makeToggle(body, "Anti-AFK", function() return cfg.antiAfk end, function(v) cfg.antiAfk = v end, 4)
	_H.rf = _H.makeRow(body, 5, 28)
	_H.makeCaption(_H.rf, "FOV", 1)
	_H.fovLbl = _H.new("TextLabel", {
		Size = UDim2.new(0, 34, 1, 0),
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 12,
		TextColor3 = _H.Theme.text,
		Text = _H.fmt(cfg.fov or 70),
		Parent = _H.rf,
	})
	_H.makeSlider(_H.rf, 50, 120, cfg.fov or 70, 1, 220, function(v)
		cfg.fov = v
		_H.fovLbl.Text = _H.fmt(v)
	end, 2)
end
do
	local cfg = _H.Config.Player
	local body = _H.makeCard(_H.playerPage, "Tween / TP", "UseTP = direct teleport. UseTween = smooth glide (TweenSpeed ang bilis). TPdelay = yung auto collect sa CandyCones — dito mo i-adjust.", 4)
	local r1 = _H.makeRow(body, 1, 32)
	_H.makeCaption(r1, "TweenSpeed", 1)
	_H.makeInput(r1, 76, function() return cfg.tweenSpeed end, function(v) cfg.tweenSpeed = math.clamp(v, 1, 1000) end, 2, true)
	_H.makeCaption(r1, "TPdelay", 3)
	_H.tpLbl = _H.new("TextLabel", {
		Size = UDim2.new(0, 54, 1, 0),
		LayoutOrder = 5,
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 12,
		TextColor3 = _H.Theme.text,
		Text = _H.fmt(cfg.tpDelay),
		Parent = r1,
	})
	_H.makeSlider(r1, 0.05, 2, cfg.tpDelay or 0.2, 0.05, 180, function(v)
		cfg.tpDelay = v
		_H.tpLbl.Text = _H.fmt(v)
	end, 4)
	_H.makeToggle(body, "UseTP", function() return cfg.useTP end, function(v) cfg.useTP = v end, 2)
	_H.makeToggle(body, "UseTween", function() return cfg.useTween end, function(v) cfg.useTween = v end, 3)
end
do
	local cfg = _H.Config.Player
	local body = _H.makeCard(_H.playerPage, "FloatingCollectable", "Auto collect ng mga lumulutang na collectable — dito mo i-adjust yung layo (dist) at bilis (delay).", 5)
	local r1 = _H.makeRow(body, 1, 28)
	_H.makeCaption(r1, "Dist", 1)
	_H.dLbl = _H.new("TextLabel", {
		Size = UDim2.new(0, 34, 1, 0),
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 12,
		TextColor3 = _H.Theme.text,
		Text = _H.fmt(cfg.floatDist or 12),
		Parent = r1,
	})
	_H.makeSlider(r1, 4, 40, cfg.floatDist or 12, 1, 220, function(v)
		cfg.floatDist = v
		_H.dLbl.Text = _H.fmt(v)
	end, 2)
	local r2 = _H.makeRow(body, 2, 28)
	_H.makeCaption(r2, "Delay", 1)
	_H.dlLbl = _H.new("TextLabel", {
		Size = UDim2.new(0, 34, 1, 0),
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextSize = 12,
		TextColor3 = _H.Theme.text,
		Text = _H.fmt(cfg.floatDelay or 0.15),
		Parent = r2,
	})
	_H.makeSlider(r2, 0.05, 1, cfg.floatDelay or 0.15, 0.05, 220, function(v)
		cfg.floatDelay = v
		_H.dlLbl.Text = _H.fmt(v)
	end, 2)
end
do
	local body = _H.makeCard(_H.playerPage, "Config", "Lahat ng pinili mo (selects, toggles, numbers) auto-save sa config file ng executor mo. Pwede mo rin manual na i-save o i-reset.", 6)
	local r1 = _H.makeRow(body, 1, 32)
	_H.makeButton(r1, "SAVE NOW", 100, _H.Theme.accent, function()
		local ok = _H.saveConfig()
		_H.setStatus(ok and ("saved sa " .. _H.CONFIG_FILE) or "save failed — check console")
	end, 1)
	_H.makeButton(r1, "RESET DEFAULTS", 130, _H.Theme.red, function()
		local fresh = _H.deepCopy(_H.DefaultConfig)
		for k in pairs(_H.Config) do _H.Config[k] = nil end
		_H.deepMerge(_H.Config, fresh)
		_H.saveConfig()
		_H.setStatus("config reset sa defaults — close (X) tapos execute ulit yung script para bumalik sa una")
	end, 2)
	_H.new("TextLabel", {
		Size = UDim2.new(0, 200, 1, 0),
		LayoutOrder = 3,
		BackgroundTransparency = 1,
		Font = Enum.Font.Gotham,
		TextSize = 11,
		TextColor3 = _H.Theme.dim,
		Text = "auto-save: " .. _H.CONFIG_FILE,
		TextXAlignment = Enum.TextXAlignment.Left,
		Parent = r1,
	})
end
do
	_H.Lighting = game:GetService("Lighting")
	_H.VirtualUser = nil
	pcall(function() _H.VirtualUser = game:GetService("VirtualUser") end)
	_H.orig = {
		FogStart = _H.Lighting.FogStart,
		FogEnd = _H.Lighting.FogEnd,
		Brightness = _H.Lighting.Brightness,
		ClockTime = _H.Lighting.ClockTime,
		Ambient = _H.Lighting.Ambient,
		OutdoorAmbient = _H.Lighting.OutdoorAmbient,
		GlobalShadows = _H.Lighting.GlobalShadows,
		EnvironmentDiffuseScale = _H.Lighting.EnvironmentDiffuseScale,
		EnvironmentSpecularScale = _H.Lighting.EnvironmentSpecularScale,
	}
	_H.origQuality = nil
	pcall(function() _H.origQuality = settings().Rendering.QualityLevel end)
	_H.lqSaved = {}
	_H.lowQualityApply = function(on)
		if on then
			if next(_H.lqSaved) == nil then
				local ok, desc = pcall(function() return workspace:GetDescendants() end)
				if ok and type(desc) == "table" then
					for _, d in ipairs(desc) do
						local cls = d.ClassName
						if (cls == "ParticleEmitter" or cls == "Trail" or cls == "Beam" or cls == "Fire" or cls == "Smoke" or cls == "Sparkles") and d.Enabled then
							_H.lqSaved[d] = true
							pcall(function() d.Enabled = false end)
						end
					end
				end
			end
			if _H.origQuality ~= nil then pcall(function() settings().Rendering.QualityLevel = Enum.QualityLevel.Level01 end) end
		else
			for d in pairs(_H.lqSaved) do
				if d and d.Parent then pcall(function() d.Enabled = true end) end
			end
			_H.lqSaved = {}
			if _H.origQuality ~= nil then pcall(function() settings().Rendering.QualityLevel = _H.origQuality end) end
		end
	end
	_H.vis = { fog = false, full = false, low = false }
	_H.applyVisuals = function(P)
		if P.nofog then
			_H.vis.fog = true
			pcall(function()
				if _H.Lighting.FogEnd ~= 100000 then _H.Lighting.FogEnd = 100000 end
				if _H.Lighting.FogStart ~= 100000 then _H.Lighting.FogStart = 100000 end
			end)
		elseif _H.vis.fog then
			_H.vis.fog = false
			pcall(function()
				_H.Lighting.FogStart = _H.orig.FogStart
				_H.Lighting.FogEnd = _H.orig.FogEnd
			end)
		end
		if P.fullbright then
			_H.vis.full = true
			pcall(function()
				if _H.Lighting.Brightness ~= 2 then _H.Lighting.Brightness = 2 end
				if _H.Lighting.ClockTime ~= 14 then _H.Lighting.ClockTime = 14 end
				if _H.Lighting.Ambient ~= Color3.fromRGB(178, 178, 178) then _H.Lighting.Ambient = Color3.fromRGB(178, 178, 178) end
				if _H.Lighting.OutdoorAmbient ~= Color3.fromRGB(178, 178, 178) then _H.Lighting.OutdoorAmbient = Color3.fromRGB(178, 178, 178) end
				if _H.Lighting.GlobalShadows ~= false then _H.Lighting.GlobalShadows = false end
				if _H.Lighting.EnvironmentDiffuseScale ~= 0 then _H.Lighting.EnvironmentDiffuseScale = 0 end
				if _H.Lighting.EnvironmentSpecularScale ~= 0 then _H.Lighting.EnvironmentSpecularScale = 0 end
			end)
		elseif _H.vis.full then
			_H.vis.full = false
			pcall(function()
				_H.Lighting.Brightness = _H.orig.Brightness
				_H.Lighting.ClockTime = _H.orig.ClockTime
				_H.Lighting.Ambient = _H.orig.Ambient
				_H.Lighting.OutdoorAmbient = _H.orig.OutdoorAmbient
				_H.Lighting.GlobalShadows = _H.orig.GlobalShadows
				_H.Lighting.EnvironmentDiffuseScale = _H.orig.EnvironmentDiffuseScale
				_H.Lighting.EnvironmentSpecularScale = _H.orig.EnvironmentSpecularScale
			end)
		end
		if P.lowQuality then
			if not _H.vis.low then _H.vis.low = true _H.lowQualityApply(true) end
		elseif _H.vis.low then
			_H.vis.low = false
			_H.lowQualityApply(false)
		end
	end
	_H.ncam = { on = false, saved = nil }
	_H.ncamPopper = function()
		local ps = _H.player:FindFirstChild("PlayerScripts")
		if not ps then return nil end
		local pm = ps:FindFirstChild("PlayerModule")
		if pm then
			local cm = pm:FindFirstChild("CameraModule")
			local zc = cm and cm:FindFirstChild("ZoomController")
			local pop = zc and zc:FindFirstChild("Popper")
			if pop then return pop end
		end
		local ok, found = pcall(function() return ps:FindFirstChild("Popper", true) end)
		if ok and found then return found end
		return nil
	end
	_H.ncamApply = function()
		local sc = (debug and debug.setconstant) or setconstant
		local gc = (debug and debug.getconstants) or getconstants
		if not sc or not gc or type(getgc) ~= "function" then
			return false, "walang debug.setconstant / getgc ang executor"
		end
		local pop = _H.ncamPopper()
		if not pop then
			return false, "walang Popper sa PlayerModule (custom camera ng laro?)"
		end
		local saved = {}
		pcall(function()
			for _, f in pairs(getgc()) do
				if type(f) == "function" then
					local okE, env = pcall(getfenv, f)
					if okE and env and env.script == pop then
						local okC, consts = pcall(gc, f)
						if okC and type(consts) == "table" then
							for i, v in pairs(consts) do
								local n = tonumber(v)
								if n == 0.25 then
									if pcall(sc, f, i, 0) then table.insert(saved, { f = f, i = i, v = v }) end
								elseif n == 0 then
									if pcall(sc, f, i, 0.25) then table.insert(saved, { f = f, i = i, v = v }) end
								end
							end
						end
					end
				end
			end
		end)
		if #saved == 0 then
			return false, "walang na-patch na constant sa Popper"
		end
		_H.ncam.saved = saved
		return true, #saved
	end
	_H.ncamRestore = function()
		if not _H.ncam.saved then return end
		local sc = (debug and debug.setconstant) or setconstant
		pcall(function()
			for _, e in ipairs(_H.ncam.saved) do
				pcall(sc, e.f, e.i, e.v)
			end
		end)
		_H.ncam.saved = nil
	end
	_H.ncamStart = function()
		if _H.ncam.on then return end
		_H.ncam.on = true
		local ok, info = _H.ncamApply()
		if ok then
			_H.setStatus("Noclipcam ON — tagos sa lahat, normal pa rin zoom at mouse")
			print("[hub] Noclipcam ON — Popper constants patched: " .. tostring(info))
		else
			_H.setStatus("Noclipcam: " .. tostring(info))
			print("[hub] Noclipcam hindi nagana: " .. tostring(info))
		end
	end
	_H.ncamStop = function()
		if not _H.ncam.on then return end
		_H.ncam.on = false
		_H.ncamRestore()
		_H.setStatus("Noclipcam OFF")
		print("[hub] Noclipcam OFF")
	end
	pcall(function()
		_H.player.Idled:Connect(function()
			if _H.Config.Player.antiAfk and _H.VirtualUser then
				pcall(function()
					_H.VirtualUser:CaptureController()
					_H.VirtualUser:ClickButton1(Vector2.new(0, 0))
				end)
				print("[hub] anti-afk click")
			end
		end)
	end)
	_H.clipParts = {}
	_H.charInsideSolid = function(ch)
		local root = ch and ch:FindFirstChild("HumanoidRootPart")
		if not root then return false end
		local ok, parts = pcall(function()
			local params = OverlapParams.new()
			params.FilterType = Enum.RaycastFilterType.Exclude
			params.FilterDescendantsInstances = { ch }
			return workspace:GetPartsInPart(root, params)
		end)
		if ok and type(parts) == "table" then
			for _, p in ipairs(parts) do
				if p and p.Parent and p.CanCollide ~= false then return true end
			end
		end
		return false
	end
	_H.noclipStep = function()
		local P = _H.Config.Player
		local ch = _H.player.Character
		if P.noclip and ch then
			if os.clock() < (_H.Lists.Own.noclipGraceUntil or 0) then
				for _, d in ipairs(ch:GetDescendants()) do
					if d:IsA("BasePart") and d.CanCollide == false then
						pcall(function() d.CanCollide = true end)
					end
				end
				_H.clipParts = {}
			else
				for _, d in ipairs(ch:GetDescendants()) do
					if d:IsA("BasePart") then
						if d.CanCollide then _H.clipParts[d] = true end
						d.CanCollide = false
					end
				end
			end
		elseif next(_H.clipParts) ~= nil then
			if ch and _H.charInsideSolid(ch) then
				for _, d in ipairs(ch:GetDescendants()) do
					if d:IsA("BasePart") then d.CanCollide = false end
				end
			else
				for d in pairs(_H.clipParts) do
					if d and d.Parent then pcall(function() d.CanCollide = true end) end
				end
				_H.clipParts = {}
			end
		end
	end
	_H.RunService.Stepped:Connect(function()
		pcall(_H.noclipStep)
	end)
	_H.baseFov = nil
	_H.hookedChar = nil
	_H.enforceHum = function(hum)
		local P = _H.Config.Player
		local ws = tonumber(P.walkspeed)
		if ws and math.abs(ws - _H.Normal.walk) > 0.01 then
			if math.abs(hum.WalkSpeed - ws) > 0.01 then hum.WalkSpeed = ws end
		end
		local jp = tonumber(P.jumppower)
		if jp and math.abs(jp - _H.Normal.jump) > 0.01 then
			if hum.UseJumpPower then
				if math.abs((tonumber(hum.JumpPower) or 0) - jp) > 0.01 then hum.JumpPower = jp end
			else
				local g = workspace.Gravity
				if g <= 0 then g = 196.2 end
				local jh = (jp * jp) / (2 * g)
				if math.abs((tonumber(hum.JumpHeight) or 0) - jh) > 0.01 then hum.JumpHeight = jh end
			end
		end
	end
	_H.hookCharacter = function(ch)
		if not ch or _H.hookedChar == ch then return end
		_H.hookedChar = ch
		task.spawn(function()
			local hum = ch:FindFirstChildOfClass("Humanoid") or ch:WaitForChild("Humanoid", 10)
			if not hum then return end
			pcall(function()
				hum:GetPropertyChangedSignal("WalkSpeed"):Connect(function()
					local ws = tonumber(_H.Config.Player.walkspeed)
					if ws and math.abs(ws - _H.Normal.walk) > 0.01 and math.abs(hum.WalkSpeed - ws) > 0.01 then hum.WalkSpeed = ws end
				end)
				hum:GetPropertyChangedSignal("JumpPower"):Connect(function()
					local jp = tonumber(_H.Config.Player.jumppower)
					if jp and hum.UseJumpPower and math.abs(jp - _H.Normal.jump) > 0.01 and math.abs((tonumber(hum.JumpPower) or 0) - jp) > 0.01 then hum.JumpPower = jp end
				end)
				hum:GetPropertyChangedSignal("JumpHeight"):Connect(function()
					local jp = tonumber(_H.Config.Player.jumppower)
					if jp and (not hum.UseJumpPower) and math.abs(jp - _H.Normal.jump) > 0.01 then
						local g = workspace.Gravity
						if g <= 0 then g = 196.2 end
						local jh = (jp * jp) / (2 * g)
						if math.abs((tonumber(hum.JumpHeight) or 0) - jh) > 0.01 then hum.JumpHeight = jh end
					end
				end)
			end)
		end)
	end
	task.spawn(function()
		while true do
			pcall(function()
				local P = _H.Config.Player
				local ch = _H.player.Character
				if ch and ch ~= _H.hookedChar then _H.hookCharacter(ch) end
				local hum = ch and ch:FindFirstChildOfClass("Humanoid")
				if hum then _H.enforceHum(hum) end
				local cam = workspace.CurrentCamera
				if cam then
					if _H.baseFov == nil then _H.baseFov = cam.FieldOfView end
					local fov = tonumber(P.fov)
					if fov and _H.baseFov and math.abs(fov - _H.baseFov) > 0.01 then
						if math.abs(cam.FieldOfView - fov) > 0.01 then cam.FieldOfView = fov end
					end
				end
				_H.applyVisuals(P)
				if P.noclipcam and not _H.ncam.on then
					_H.ncamStart()
				elseif (not P.noclipcam) and _H.ncam.on then
					_H.ncamStop()
				end
			end)
			task.wait(0.05)
		end
	end)
end
_H.footer = _H.new("Frame", {
	Name = "Footer",
	Size = UDim2.new(1, -28, 0, 22),
	Position = UDim2.new(0, 14, 1, -28),
	BackgroundColor3 = _H.Theme.panel,
	BorderSizePixel = 0,
	Active = true,
	Parent = _H.win,
})
_H.addCorner(_H.footer, 8)
_H.statusLabel = _H.new("TextLabel", {
	Size = UDim2.new(1, -16, 1, 0),
	Position = UDim2.new(0, 8, 0, 0),
	BackgroundTransparency = 1,
	Font = Enum.Font.Gotham,
	TextSize = 11,
	TextColor3 = _H.Theme.dim,
	Text = "LScript HK — ready",
	TextXAlignment = Enum.TextXAlignment.Left,
	TextTruncate = Enum.TextTruncate.AtEnd,
	Parent = _H.footer,
})
_H.makeDraggable(_H.footer)
_H.content.Size = UDim2.new(1, -28, 1, -144)
_H.showTab("Auto")
print("[hub] LScript HK ready | 6 tabs | config: " .. _H.CONFIG_FILE)
do local b=_G.LHK_BOOT if b and b.g then b.g:Destroy() end _G.LHK_BOOT=nil end
