// Erekir Resonator - restore modified wall health after a map loads.
// WorldLoadEvent fires before building entities are fully loaded, so wait one tick.
Events.on(WorldLoadEvent, function(event){
    Time.run(1, function(){
        Groups.build.each(function(build){
            if(build == null || build.block == null) return;

            var name = build.block.name;

            if(
                name == "beryllium-wall" ||
                name == "beryllium-wall-large" ||
                name == "tungsten-wall" ||
                name == "tungsten-wall-large" ||
                name == "blast-door"
            ){
                build.health = build.maxHealth;
            }
        });
    });
});

// Боеприпас "нестабильная материя": копии ванильных снарядов, перекрашенные в свой цвет.
// Все эффекты, спрайты, следы и осколки берутся из оригинала.
Events.on(ContentInitEvent, function(e){
    var color = Color.valueOf("d98272"); // цвет снарядов
    var front = Color.valueOf("ffffff"); // цвет сердцевины

    function recolor(src){
        var b = src.copy();
        b.hitColor = color;
        b.backColor = color;
        b.trailColor = color;
        b.frontColor = front;
        b.lightningColor = color;
        b.buildingDamageMultiplier = 0.00002;
        if(b.fragBullet != null) b.fragBullet = recolor(b.fragBullet);
        return b;
    }

    function add(turret, sourceItem, stats){
        var b = recolor(turret.ammoTypes.get(sourceItem));
        for(var key in stats) b[key] = stats[key];
        turret.ammoTypes.put(Items.fissileMatter, b);
        turret.itemFilter[Items.fissileMatter.id] = true;
    }

    add(Blocks.breach, Items.beryllium, {
        speed: 4, damage: 90, lifetime: 47.5, ammoMultiplier: 5, blockArmorMultiplier: 0.8
    });
    add(Blocks.diffuse, Items.graphite, {
        speed: 4, damage: 80, lifetime: 31, ammoMultiplier: 1
    });
    add(Blocks.disperse, Items.tungsten, {
        speed: 4, damage: 100, lifetime: 50, ammoMultiplier: 1
    });
    add(Blocks.titan, Items.thorium, {
        speed: 2.5, damage: 390, splashDamage: 390, lifetime: 140, ammoMultiplier: 1, knockback: 2
    });
});
