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
