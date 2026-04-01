"use client";

import { Plus } from "lucide-react";
import { AVAILABLE_SKILLS, SkillCatalogEntry } from "@/types/agent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SkillsListProps {
  installed: string[];
  onInstall?: (skillName: string) => void;
}

export function SkillsList({ installed, onInstall }: SkillsListProps) {
  const installedSkills = AVAILABLE_SKILLS.filter((s) => installed.includes(s.name));
  const availableSkills = AVAILABLE_SKILLS.filter((s) => !installed.includes(s.name));

  return (
    <div className="space-y-4">
      {/* Installed */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center justify-between">
            <span>Installed Skills</span>
            <Badge variant="secondary">{installedSkills.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {installedSkills.length === 0 ? (
            <p className="text-sm text-gray-500">No skills installed yet.</p>
          ) : (
            installedSkills.map((skill) => (
              <SkillRow key={skill.name} skill={skill} installed />
            ))
          )}
        </CardContent>
      </Card>

      {/* Available */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Skill Store</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {availableSkills.map((skill) => (
            <SkillRow
              key={skill.name}
              skill={skill}
              onInstall={onInstall}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function SkillRow({
  skill,
  installed,
  onInstall,
}: {
  skill: SkillCatalogEntry;
  installed?: boolean;
  onInstall?: (name: string) => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/2 p-3 hover:border-white/10 transition-colors">
      <span className="text-xl flex-shrink-0">{skill.icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-white">{skill.displayName}</p>
          <Badge
            variant={skill.tier === "free" ? "success" : "warning"}
            className="text-[10px] py-0"
          >
            {skill.tier === "free" ? "Free" : "Paid"}
          </Badge>
        </div>
        <p className="text-xs text-gray-600 truncate mt-0.5">{skill.description}</p>
      </div>
      <div className="flex-shrink-0">
        {installed ? (
          <Badge variant="default" className="text-xs">Active</Badge>
        ) : (
          <Button
            size="sm"
            variant="outline"
            onClick={() => onInstall?.(skill.name)}
            className="h-7 px-2 text-xs"
          >
            <Plus className="h-3 w-3 mr-1" />
            Install
          </Button>
        )}
      </div>
    </div>
  );
}
